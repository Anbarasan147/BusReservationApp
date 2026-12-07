import { useState } from 'react';

const PAYMENT_METHODS = [
  { id: 'upi', label: 'UPI', hint: 'Google Pay · PhonePe · Paytm' },
  { id: 'card', label: 'Credit / Debit card' },
  { id: 'netbanking', label: 'Net banking' },
  { id: 'wallet', label: 'Wallet' },
];

export default function PaymentPage({
  baseFare,
  fee,
  appliedOffer,
  discountAmount = 0,
  totalAmount,
  onBack,
  onConfirm,
}) {
  const [method, setMethod] = useState('upi');

  return (
    <div className="wrap">
      <button type="button" className="back" onClick={onBack}>
        ← Back to passenger details
      </button>

      <div className="steps">
        <span className="on">Seats</span>
        <span className="on">Boarding</span>
        <span className="on">Passenger</span>
        <span className="on">Payment</span>
      </div>

      <div className="two-col">
        <div className="white-card">
          <h2>Complete your payment</h2>
          <p className="muted">Choose a payment method to continue.</p>

          {PAYMENT_METHODS.map((opt) => (
            <label key={opt.id} className="pay-option">
              <input
                type="radio"
                name="pay"
                checked={method === opt.id}
                onChange={() => setMethod(opt.id)}
              />{' '}
              <b>{opt.label}</b>
              {opt.hint && <span className="muted">{opt.hint}</span>}
            </label>
          ))}

          <div className="notice">
            Demo checkout only. No real payment will be collected.
          </div>

          <button
            type="button"
            className="btn"
            style={{ width: '100%' }}
            onClick={onConfirm}
          >
            PAY ₹{totalAmount} &amp; CONFIRM BOOKING
          </button>
        </div>

        <aside className="white-card">
          <h3>Price details</h3>
          <div className="summary-line">
            <span>Bus fare</span>
            <b>₹{baseFare}</b>
          </div>
          <div className="summary-line">
            <span>Convenience fee</span>
            <b>₹{fee}</b>
          </div>
          {appliedOffer && discountAmount > 0 && (
            <div className="summary-line" style={{ color: 'var(--green)' }}>
              <span>Promo ({appliedOffer.code})</span>
              <b>-₹{discountAmount}</b>
            </div>
          )}
          <hr style={{ border: 0, borderTop: '1px solid var(--line)' }} />
          <div className="summary-line">
            <b>Total payable</b>
            <b className="total">₹{totalAmount}</b>
          </div>
        </aside>
      </div>
    </div>
  );
}

