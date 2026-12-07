export default function PassengerPage({
  passenger,
  onChangePassenger,
  routeLabel,
  seatLabel,
  totalAmount,
  busType,
  onBack,
  onContinue,
}) {
  return (
    <div className="wrap">
      <button type="button" className="back" onClick={onBack}>
        ← Back
      </button>

      <div className="steps">
        <span className="on">1. Seats</span>
        <span className="on">2. Boarding</span>
        <span className="on">3. Passenger</span>
        <span>4. Payment</span>
      </div>

      <div className="two-col">
        <div className="white-card">
          <h2>Passenger details</h2>
          <p className="muted">Enter the details of the person travelling.</p>

          <div className="form-grid">
            <div className="input-wrap">
              <label htmlFor="pass-name">FULL NAME</label>
              <input
                id="pass-name"
                placeholder="As per ID proof"
                value={passenger.name}
                onChange={(e) => onChangePassenger('name', e.target.value)}
              />
            </div>
            <div className="input-wrap">
              <label htmlFor="pass-age">AGE</label>
              <input
                id="pass-age"
                type="number"
                placeholder="Age"
                value={passenger.age}
                onChange={(e) => onChangePassenger('age', e.target.value)}
              />
            </div>
            <div className="input-wrap">
              <label htmlFor="pass-gender">GENDER</label>
              <select
                id="pass-gender"
                value={passenger.gender}
                onChange={(e) => onChangePassenger('gender', e.target.value)}
              >
                <option value="">Select gender</option>
                <option>Female</option>
                <option>Male</option>
                <option>Other</option>
              </select>
            </div>
            <div className="input-wrap">
              <label htmlFor="pass-phone">MOBILE NUMBER</label>
              <input
                id="pass-phone"
                placeholder="+91 98765 43210"
                value={passenger.phone}
                onChange={(e) => onChangePassenger('phone', e.target.value)}
              />
            </div>
            <div className="input-wrap">
              <label htmlFor="pass-email">EMAIL ADDRESS</label>
              <input
                id="pass-email"
                type="email"
                placeholder="you@example.com"
                value={passenger.email}
                onChange={(e) => onChangePassenger('email', e.target.value)}
              />
            </div>
          </div>

          <div className="notice">
            A valid mobile number is required for booking updates and ticket
            delivery.
          </div>

          <button type="button" className="btn" onClick={onContinue}>
            CONTINUE TO PAYMENT →
          </button>
        </div>

        <aside className="white-card">
          <h3>Trip summary</h3>
          <p>
            <b>{routeLabel}</b>
          </p>
          <p className="muted">Tonight · {busType || 'AC Sleeper'}</p>
          <div className="summary-line">
            <span>Seats</span>
            <b>{seatLabel || '—'}</b>
          </div>
          <div className="summary-line">
            <span>Total</span>
            <b>₹{totalAmount}</b>
          </div>
        </aside>
      </div>
    </div>
  );
}

