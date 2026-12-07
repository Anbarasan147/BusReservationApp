package com.tripora.controller;

import com.tripora.entity.SupportTicket;
import com.tripora.repository.SupportTicketRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.mail.SimpleMailMessage;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/support")
public class SupportController {
    private final SupportTicketRepository repo;

    @Autowired(required = false)
    private JavaMailSender mailSender;

    public SupportController(SupportTicketRepository repo) {
        this.repo = repo;
    }

    @PostMapping
    public SupportTicket submitSupport(@RequestBody SupportTicket ticket) {
        SupportTicket saved = repo.save(ticket);
        if (mailSender != null) {
            try {
                SimpleMailMessage msg = new SimpleMailMessage();
                msg.setTo("anbarasan3232l@gmail.com");
                msg.setSubject("Tripora Support Request #" + saved.getId());
                msg.setText("From: " + saved.getSenderEmail() + "\n\n" + saved.getMessage());
                mailSender.send(msg);
            } catch (Exception ignored) {
                // Email sending is optional until SMTP credentials are configured
            }
        }
        return saved;
    }
}

