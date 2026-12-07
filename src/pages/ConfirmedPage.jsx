import { QRCodeSVG } from 'qrcode.react';

export default function ConfirmedPage({
  bookingCode,
  routeLabel,
  passengerName,
  seatLabel,
  bus,
  onViewBookings,
}) {
  const code = bookingCode || 'TP-482951';
  const displaySeats = seatLabel || 'L1';
  const displayName = passengerName?.trim() || 'Demo traveller';
  const qrValue = `TRIPORA|${code}|${routeLabel}|${displaySeats}`;

  return (
    <div className="wrap">
      <div
        className="white-card center"
        style={{ maxWidth: 720, margin: '30px auto' }}
      >
        <div className="success-icon">✓</div>
        <h1 style={{ font: '800 27px Manrope' }}>Your booking is confirmed!</h1>
        <p className="muted">
          Your demo e-ticket is ready. Have a wonderful journey.
        </p>

        <div className="ticket" style={{ textAlign: 'left', margin: '25px 0' }}>
          <div>
            <span className="rating">CONFIRMED</span>
            <h3>{routeLabel}</h3>
            <p>Passenger: {displayName}</p>
            <p>Seat: {displaySeats}</p>
            <p>
              Booking ID: <b>{code}</b>
            </p>
            <p>
              Departure:{' '}
              {bus ? `${bus.depart} · ${bus.type}` : '10:30 PM · AC Sleeper'}
            </p>
          </div>
          <div>
            <QRCodeSVG value={qrValue} size={100} />
          </div>
        </div>

        <button type="button" className="btn" onClick={onViewBookings}>
          VIEW MY BOOKINGS
        </button>{' '}
        <button
          type="button"
          className="chip"
          onClick={() => window.print()}
        >
          Print ticket
        </button>
      </div>
    </div>
  );
}
