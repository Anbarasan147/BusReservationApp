export default function OperatorPage() {
  return (
    <div className="wrap">
      <div className="section-title">
        <div>
          <h2>Operator dashboard</h2>
          <p>Business performance at a glance</p>
        </div>
      </div>

      <div className="dashboard">
        <div className="metric">
          <small>Revenue today</small>
          <b>₹4.82L</b>
          <small>↑ 12.4%</small>
        </div>
        <div className="metric">
          <small>Occupancy</small>
          <b>86%</b>
          <small>42 trips</small>
        </div>
        <div className="metric">
          <small>Bookings</small>
          <b>1,284</b>
          <small>Today</small>
        </div>
        <div className="metric">
          <small>Cancellations</small>
          <b>3.8%</b>
          <small>This week</small>
        </div>
      </div>

      <div className="white-card" style={{ marginTop: 17 }}>
        <h3>Operational controls</h3>
        <p className="muted">
          Fleet scheduling · Driver rest compliance · Maintenance intervals ·
          Seat inventory · Bot detection · Waitlist priority.
        </p>
        <div className="notice">
          Production admin features require role-based access and server-side
          validation.
        </div>
      </div>
    </div>
  );
}

