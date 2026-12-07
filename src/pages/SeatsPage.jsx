import {
  BOOKED_SEATS,
  CONVENIENCE_FEE,
  LOCKED_SEATS,
  WOMEN_SEATS,
} from '../data/mockData';

export default function SeatsPage({
  bus,
  currentDeck,
  selectedSeats,
  appliedOffer,
  discountAmount = 0,
  onChangeDeck,
  onToggleSeat,
  onBack,
  onContinue,
}) {
  const fare = bus ? bus.price : 1050;
  const baseFare = selectedSeats.length * fare;
  const fee = selectedSeats.length ? CONVENIENCE_FEE : 0;
  const total = Math.max(0, baseFare + fee - discountAmount);
  const prefix = currentDeck === 'lower' ? 'L' : 'U';
  const seatLabel = selectedSeats.length
    ? selectedSeats.map((n) => `${prefix}${n}`).join(', ')
    : 'None';

  return (
    <div className="wrap">
      <button type="button" className="back" onClick={onBack}>
        ← Back to buses
      </button>

      <div className="steps">
        <span className="on">1. Select seats</span>
        <span>2. Passenger details</span>
        <span>3. Payment</span>
      </div>

      <div className="section-title">
        <div>
          <h2>Select your seats</h2>
          <p>
            {bus
              ? `${bus.name} · ${bus.type} · ${bus.depart}`
              : 'AC Sleeper · Select your preferred berth'}
          </p>
        </div>
        <span className="rating">★ {bus ? bus.rating : '4.6'} / 5</span>
      </div>

      <div className="two-col">
        <div className="white-card">
          <div className="deck-tabs">
            <button
              type="button"
              className={currentDeck === 'lower' ? 'active' : ''}
              onClick={() => onChangeDeck('lower')}
            >
              Lower deck
            </button>
            <button
              type="button"
              className={currentDeck === 'upper' ? 'active' : ''}
              onClick={() => onChangeDeck('upper')}
            >
              Upper deck
            </button>
          </div>

          <div className="legend">
            <span>
              <i style={{ background: '#e9f8f1' }} />
              Available
            </span>
            <span>
              <i style={{ background: '#edf0f4' }} />
              Booked
            </span>
            <span>
              <i style={{ background: '#fff1d8' }} />
              Held
            </span>
            <span>
              <i style={{ background: '#1769e8' }} />
              Selected
            </span>
            <span>♡ Women-friendly adjacency</span>
          </div>

          <div className="seat-layout">
            <div className="deck">
              <div className="muted">FRONT OF BUS ↑</div>
              <div className="seat-grid">
                {Array.from({ length: 24 }, (_, idx) => idx + 1).map((seatNum) => {
                  const isBooked = BOOKED_SEATS.includes(seatNum);
                  const isLocked = LOCKED_SEATS.includes(seatNum);
                  const isSelected = selectedSeats.includes(seatNum);
                  const isWomen = WOMEN_SEATS.includes(seatNum);

                  const className = [
                    'seat',
                    isBooked ? 'booked' : '',
                    isLocked ? 'locked' : '',
                    isSelected ? 'selected' : '',
                    isWomen ? 'women' : '',
                  ]
                    .filter(Boolean)
                    .join(' ');

                  return (
                    <button
                      key={seatNum}
                      type="button"
                      className={className}
                      disabled={isBooked || isLocked}
                      onClick={() => onToggleSeat(seatNum)}
                    >
                      {prefix}
                      {seatNum}
                    </button>
                  );
                })}
              </div>
              <div className="muted" style={{ marginTop: 12 }}>
                Door · Driver
              </div>
            </div>

            <div>
              <h3 style={{ marginTop: 0 }}>Seat information</h3>
              <p className="muted">
                Select one or more green seats. Some adjacent seats are
                highlighted as women-friendly indicators.
              </p>
              <div className="notice">
                Seat holds are simulated in this frontend. Live concurrent holds
                require a server.
              </div>
            </div>
          </div>
        </div>

        <aside className="white-card">
          <h3 style={{ marginTop: 0 }}>Fare summary</h3>
          <div className="summary-line">
            <span>Selected seats</span>
            <b>{seatLabel}</b>
          </div>
          <div className="summary-line">
            <span>Base fare</span>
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
            <b>Total amount</b>
            <b className="total">₹{total}</b>
          </div>
          <button
            type="button"
            className="btn"
            style={{ width: '100%' }}
            onClick={onContinue}
          >
            CONTINUE →
          </button>
          <p className="muted">You can review your details before payment.</p>
        </aside>
      </div>
    </div>
  );
}

