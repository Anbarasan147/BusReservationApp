package com.tripora.controller;

import com.tripora.entity.User;
import com.tripora.repository.UserRepository;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.core.ParameterizedTypeReference;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.client.RestClient;

import java.security.SecureRandom;
import java.time.Instant;
import java.util.Map;
import java.util.concurrent.ConcurrentHashMap;

@RestController
@RequestMapping("/api/auth")
public class AuthController {

    @Value("${twofactor.api-key:}")
    private String apiKey;

    @Value("${twofactor.template-name:}")
    private String templateName;

    private final UserRepository userRepo;
    private final RestClient restClient = RestClient.create("https://2factor.in/API/V1");
    private final SecureRandom random = new SecureRandom();
    private final Map<String, OtpEntry> otpStore = new ConcurrentHashMap<>();

    private record OtpEntry(String code, Instant expiresAt) {}

    public AuthController(UserRepository userRepo) {
        this.userRepo = userRepo;
    }

    @PostMapping("/send-otp")
    public ResponseEntity<?> sendOtp(@RequestBody Map<String, String> body) {
        if (apiKey.isBlank()) {
            return ResponseEntity.status(HttpStatus.SERVICE_UNAVAILABLE)
                    .body(Map.of("error", "TWOFACTOR_API_KEY is not configured on the server."));
        }

        String phone = normalizePhone(body.get("phone"));
        if (phone.length() < 10) {
            return ResponseEntity.badRequest()
                    .body(Map.of("error", "Please enter a valid mobile number."));
        }

        String otp = String.valueOf(100000 + random.nextInt(900000));

        try {
            Map<String, Object> response;
            if (!templateName.isBlank()) {
                response = restClient.get()
                        .uri("/{apiKey}/SMS/{phone}/{otp}/{template}",
                                apiKey, phone, otp, templateName)
                        .retrieve()
                        .body(new ParameterizedTypeReference<>() {});
            } else {
                response = restClient.get()
                        .uri("/{apiKey}/SMS/{phone}/{otp}",
                                apiKey, phone, otp)
                        .retrieve()
                        .body(new ParameterizedTypeReference<>() {});
            }

            if (response == null || !"Success".equalsIgnoreCase(String.valueOf(response.get("Status")))) {
                String details = response != null ? String.valueOf(response.get("Details")) : "Failed to send OTP";
                return ResponseEntity.status(HttpStatus.BAD_REQUEST)
                        .body(Map.of("error", details));
            }

            otpStore.put(phone, new OtpEntry(otp, Instant.now().plusSeconds(300)));
            return ResponseEntity.ok(Map.of("sent", true, "phone", phone));
        } catch (Exception ex) {
            return ResponseEntity.status(HttpStatus.BAD_GATEWAY)
                    .body(Map.of("error", "OTP service error: " + ex.getMessage()));
        }
    }

    @PostMapping("/verify-otp")
    public ResponseEntity<?> verifyOtp(@RequestBody Map<String, String> body) {
        String phone = normalizePhone(body.get("phone"));
        String code = body.getOrDefault("code", "").trim();

        if (phone.length() < 10 || code.isEmpty()) {
            return ResponseEntity.badRequest()
                    .body(Map.of("error", "Phone number and OTP code are required."));
        }

        OtpEntry entry = otpStore.get(phone);
        if (entry == null || Instant.now().isAfter(entry.expiresAt())) {
            otpStore.remove(phone);
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED)
                    .body(Map.of("error", "OTP expired or not requested. Please resend OTP."));
        }

        if (!entry.code().equals(code)) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED)
                    .body(Map.of("error", "Invalid OTP code."));
        }

        otpStore.remove(phone);
        User user = userRepo.findByPhone(phone)
                .orElseGet(() -> userRepo.save(new User(phone)));
        return ResponseEntity.ok(Map.of(
                "verified", true,
                "userId", user.getId(),
                "phone", user.getPhone()
        ));
    }

    private String normalizePhone(String raw) {
        if (raw == null) return "";
        String cleaned = raw.replaceAll("[^0-9+]", "");
        if (!cleaned.startsWith("+") && cleaned.length() == 10) {
            return "+91" + cleaned;
        }
        return cleaned;
    }
}
