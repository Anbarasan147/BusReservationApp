import { useState } from 'react';
import { SUPPORT_EMAIL, SUPPORT_FORM_ENDPOINT } from '../data/mockData';

export default function SupportPage({ onToast }) {
  const [senderEmail, setSenderEmail] = useState('');
  const [supportMsg, setSupportMsg] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const trimmedMsg = supportMsg.trim();
    if (!trimmedMsg) {
      onToast('Please enter a message before submitting.');
      return;
    }

    fetch('/api/support', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        senderEmail: senderEmail.trim() || 'not-provided@tripora.example',
        message: trimmedMsg,
      }),
    }).catch(() => {});

    if (SUPPORT_FORM_ENDPOINT) {
      try {
        setSubmitting(true);
        const res = await fetch(SUPPORT_FORM_ENDPOINT, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify({
            email: senderEmail.trim() || 'not-provided@tripora.example',
            message: trimmedMsg,
            _subject: 'Tripora Support Request',
          }),
        });
        if (!res.ok) throw new Error('Failed to send');
        onToast(`Support request sent to ${SUPPORT_EMAIL}!`);
        setSenderEmail('');
        setSupportMsg('');
      } catch {
        onToast('Could not send via form service. Opening your mail app...');
        openMailClient(senderEmail, trimmedMsg);
      } finally {
        setSubmitting(false);
      }
      return;
    }

    openMailClient(senderEmail, trimmedMsg);
    onToast(`Opening mail client to send to ${SUPPORT_EMAIL}`);
    setSenderEmail('');
    setSupportMsg('');
  };

  const openMailClient = (replyTo, message) => {
    const subject = encodeURIComponent('Tripora Support Request');
    const body = encodeURIComponent(
      `${replyTo.trim() ? `From: ${replyTo.trim()}\n\n` : ''}${message}`
    );
    window.location.href = `mailto:${SUPPORT_EMAIL}?subject=${subject}&body=${body}`;
  };

  return (
    <div className="wrap">
      <div className="section-title">
        <div>
          <h2>How can we help?</h2>
          <p>Find answers or contact our support team</p>
        </div>
      </div>

      <div className="two-col">
        <div className="white-card">
          <h3>Frequently asked questions</h3>
          <details open>
            <summary>How do I cancel my ticket?</summary>
            <p className="muted">
              Open My Trips, choose your booking and select Cancel. The
              applicable refund is shown before confirmation.
            </p>
          </details>
          <hr style={{ border: 0, borderTop: '1px solid var(--line)' }} />
          <details>
            <summary>Can I change my boarding point?</summary>
            <p className="muted">
              Boarding point changes depend on operator rules and availability.
            </p>
          </details>
          <hr style={{ border: 0, borderTop: '1px solid var(--line)' }} />
          <details>
            <summary>Where can I track my bus?</summary>
            <p className="muted">
              Open your confirmed trip and select Live tracking when GPS is
              enabled by the operator.
            </p>
          </details>
        </div>

        <form className="white-card" onSubmit={handleSubmit}>
          <h3>Contact support</h3>
          <p className="muted">We&apos;re here to help with your journey.</p>
          <p>☎ 8248476519</p>
          <p>
            ✉{' '}
            <a href={`mailto:${SUPPORT_EMAIL}`} style={{ color: 'var(--blue)' }}>
              {SUPPORT_EMAIL}
            </a>
          </p>
          <div className="input-wrap" style={{ marginBottom: 12 }}>
            <label htmlFor="support-email">YOUR EMAIL (OPTIONAL)</label>
            <input
              id="support-email"
              type="email"
              placeholder="you@example.com"
              value={senderEmail}
              onChange={(e) => setSenderEmail(e.target.value)}
            />
          </div>
          <div className="input-wrap">
            <label htmlFor="support-msg">YOUR MESSAGE</label>
            <input
              id="support-msg"
              placeholder="Tell us how we can help"
              value={supportMsg}
              onChange={(e) => setSupportMsg(e.target.value)}
            />
          </div>
          <button
            type="submit"
            className="btn"
            style={{ marginTop: 12 }}
            disabled={submitting}
          >
            {submitting ? 'Sending...' : 'Submit request'}
          </button>
        </form>
      </div>
    </div>
  );
}
