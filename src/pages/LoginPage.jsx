import { useState } from 'react';

export default function LoginPage({ user, onLoginSuccess, onLogout, onToast }) {
  const [phone, setPhone] = useState('');
  const [otp, setOtp] = useState('');
  const [step, setStep] = useState('phone');
  const [sentTo, setSentTo] = useState('');
  const [loading, setLoading] = useState(false);

  if (user) {
    return (
      <div className="wrap">
        <div
          className="white-card center"
          style={{ maxWidth: 460, margin: '35px auto' }}
        >
          <div className="success-icon">✓</div>
          <h2>Signed in</h2>
          <p className="muted">
            You are signed in with <b>{user.phone}</b>
          </p>
          <button
            type="button"
            className="btn"
            style={{ width: '100%', marginTop: 12 }}
            onClick={() => {
              onLogout();
              setStep('phone');
              setPhone('');
              setOtp('');
            }}
          >
            SIGN OUT
          </button>
        </div>
      </div>
    );
  }

  const handleSendOtp = async (e) => {
    e.preventDefault();
    if (!phone.trim()) {
      onToast('Please enter your mobile number.');
      return;
    }

    try {
      setLoading(true);
      const res = await fetch('/api/auth/send-otp', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ phone: phone.trim() }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        onToast(data.error || 'Failed to send OTP.');
        return;
      }
      setSentTo(data.phone || phone.trim());
      setStep('otp');
      onToast(`OTP sent to ${data.phone || phone.trim()}`);
    } catch {
      onToast('Could not reach authentication server.');
    } finally {
      setLoading(false);
    }
  };

  const handleVerifyOtp = async (e) => {
    e.preventDefault();
    if (!otp.trim()) {
      onToast('Please enter the OTP code.');
      return;
    }

    try {
      setLoading(true);
      const res = await fetch('/api/auth/verify-otp', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ phone: sentTo || phone.trim(), code: otp.trim() }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        onToast(data.error || 'Invalid or expired OTP.');
        return;
      }
      onLoginSuccess({ userId: data.userId, phone: data.phone });
    } catch {
      onToast('Could not verify OTP.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="wrap">
      <div
        className="white-card"
        style={{ maxWidth: 460, margin: '35px auto' }}
      >
        <h2>Welcome to Tripora</h2>
        <p className="muted">
          {step === 'phone'
            ? 'Sign in with OTP to manage your bookings and get exclusive offers.'
            : `Enter the verification code sent via SMS to ${sentTo}`}
        </p>

        {step === 'phone' ? (
          <form onSubmit={handleSendOtp}>
            <div className="input-wrap" style={{ margin: '18px 0' }}>
              <label htmlFor="login-phone">MOBILE NUMBER</label>
              <input
                id="login-phone"
                placeholder="+91 98765 43210"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
              />
            </div>
            <button
              type="submit"
              className="btn"
              style={{ width: '100%' }}
              disabled={loading}
            >
              {loading ? 'SENDING OTP...' : 'CONTINUE'}
            </button>
          </form>
        ) : (
          <form onSubmit={handleVerifyOtp}>
            <div className="input-wrap" style={{ margin: '18px 0' }}>
              <label htmlFor="login-otp">OTP CODE</label>
              <input
                id="login-otp"
                placeholder="Enter 6-digit OTP"
                value={otp}
                onChange={(e) => setOtp(e.target.value)}
              />
            </div>
            <button
              type="submit"
              className="btn"
              style={{ width: '100%' }}
              disabled={loading}
            >
              {loading ? 'VERIFYING...' : 'VERIFY & SIGN IN'}
            </button>
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                marginTop: 12,
              }}
            >
              <button
                type="button"
                className="chip"
                onClick={() => {
                  setStep('phone');
                  setOtp('');
                }}
              >
                ← Change number
              </button>
              <button
                type="button"
                className="chip"
                disabled={loading}
                onClick={handleSendOtp}
              >
                Resend OTP
              </button>
            </div>
          </form>
        )}

        <p className="muted center" style={{ marginTop: 16 }}>
          By continuing, you agree to our Terms &amp; Privacy Policy.
        </p>
      </div>
    </div>
  );
}
