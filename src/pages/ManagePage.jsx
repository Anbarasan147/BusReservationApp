import { useEffect, useState } from 'react';

export default function ManagePage({
  routeLabel,
  seatLabel,
  totalAmount,
  bus,
  onViewTicket,
  onContactSupport,
  onToast,
}) {
  const [bookings, setBookings] = useState([]);
  const [showRefundFor, setShowRefundFor] = useState(null);

  useEffect(() => {
    let active = true;
    fetch('/api/bookings')
      .then((res) => (res.ok ? res.json() : Promise.reject()))
      .then((data) => {
        if (active && Array.isArray(data)) {
          setBookings(data);
        }
      })
      .catch(() => {
        // Fallback to local preview if backend is offline
      });
    return () => {
      active = false;
    };
  }, []);

  const handleCancel = async (code) => {
    setShowRefundFor(code);
    try {
      const res = await fetch(`/api/bookings/${encodeURIComponent(code)}/cancel`, {
        method: 'POST',
      });
      if (res.ok) {
        const updated = await res.json();
        setBookings((prev) =>
          prev.map((b) => (b.bookingCode === code ? updated : b))
        );
        onToast(`Booking ${code} cancelled.`);
      }
    } catch {
      // Offline fallback: still shows refund preview
    }
  };

  const displayList =
    bookings.length > 0
      ? bookings
      : [
          {
            bookingCode: 'TP-482951',
            routeLabel,
            seatCodes: seatLabel || 'L1',
            totalAmount: totalAmount || 1050,
            status: 'CONFIRMED',
          },
        ];

  return (
    <div className="wrap">
      <div className="section-title">
        <div>
          <h2>My trips</h2>
          <p>View and manage your upcoming journeys</p>
        </div>
      </div>

      {displayList.map((item) => (
        <div key={item.bookingCode} className="white-card">
          <div className="ticket">
            <div>
              <span className="rating">
                {item.status === 'CANCELLED'
                  ? 'CANCELLED'
                  : 'UPCOMING · CONFIRMED'}
              </span>
              <h3>{item.routeLabel || routeLabel}</h3>
              <p>
                Tonight ·{' '}
                {bus ? `${bus.depart} · ${bus.type}` : '10:30 PM · AC Sleeper'}
              </p>
              <p>
                Booking ID: {item.bookingCode} · Seat {item.seatCodes || 'L1'}
              </p>
            </div>
            <div className="price">
              ₹{(item.totalAmount || 1050).toLocaleString('en-IN')}
            </div>
          </div>

          <div className="actions" style={{ marginTop: 17 }}>
            <button type="button" className="btn" onClick={onViewTicket}>
              View ticket
            </button>
            <button
              type="button"
              className="chip"
              onClick={() =>
                onToast(
                  'Reschedule flow: select a new date and pay only fare difference in the production app.'
                )
              }
            >
              Reschedule
            </button>
            <button
              type="button"
              className="chip"
              onClick={() =>
                onToast('Seat swap flow: live availability check required.')
              }
            >
              Change seat
            </button>
            {item.status !== 'CANCELLED' && (
              <button
                type="button"
                className="chip"
                onClick={() => handleCancel(item.bookingCode)}
              >
                Cancel booking
              </button>
            )}
          </div>

          {showRefundFor === item.bookingCode && (
            <div className="notice">
              Estimated refund preview: 90% if cancelled more than 24 hours
              before departure; 50% between 6 and 24 hours; below 6 hours
              subject to operator policy. This is sample policy only.
            </div>
          )}
        </div>
      ))}

      <div className="white-card">
        <h3>Need help with your booking?</h3>
        <p className="muted">
          Our support team can help with cancellations, refunds and trip
          changes.
        </p>
        <button type="button" className="chip" onClick={onContactSupport}>
          Contact support →
        </button>
      </div>
    </div>
  );
}
