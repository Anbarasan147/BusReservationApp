import { POPULAR_ROUTES } from '../data/mockData';

export default function HomePage({
  searchParams,
  onChangeSearch,
  onSearch,
  onSelectRoute,
  onNavigate,
}) {
  return (
    <div>
      <section className="hero">
        <div className="wrap">
          <h1>Where do you want to go?</h1>
          <p>Book bus tickets with comfort, convenience and confidence.</p>
          <div className="search-card">
            <div className="field">
              <label htmlFor="from-input">FROM</label>
              <input
                id="from-input"
                value={searchParams.from}
                onChange={(e) => onChangeSearch('from', e.target.value)}
              />
              <div className="hint">Tamil Nadu, India</div>
            </div>
            <div className="field">
              <label htmlFor="to-input">TO</label>
              <input
                id="to-input"
                value={searchParams.to}
                onChange={(e) => onChangeSearch('to', e.target.value)}
              />
              <div className="hint">Karnataka, India</div>
            </div>
            <div className="field">
              <label htmlFor="date-input">TRAVEL DATE</label>
              <input
                id="date-input"
                type="date"
                value={searchParams.date}
                onChange={(e) => onChangeSearch('date', e.target.value)}
              />
              <div className="hint">Select your journey date</div>
            </div>
            <div className="field">
              <label htmlFor="pax-select">PASSENGERS</label>
              <select
                id="pax-select"
                value={searchParams.pax}
                onChange={(e) => onChangeSearch('pax', e.target.value)}
              >
                <option>1 Passenger</option>
                <option>2 Passengers</option>
                <option>3 Passengers</option>
                <option>4 Passengers</option>
                <option>5 Passengers</option>
              </select>
              <div className="hint">Adults · Any age</div>
            </div>
            <button type="button" className="searchbtn" onClick={onSearch}>
              SEARCH BUSES →
            </button>
          </div>
        </div>
      </section>

      <div className="wrap search-wrap">
        <div className="quick">
          <span>
            ✦ <b>Best price</b> guarantee
          </span>
          <span>✓ Free cancellation on select buses</span>
          <span>◉ Verified bus operators</span>
        </div>

        <div className="section-title">
          <div>
            <h2>Offers for your next trip</h2>
            <p>Handpicked deals to make every journey better</p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('offers')}
            style={{
              background: 'none',
              border: 0,
              color: 'var(--blue)',
              fontSize: 13,
              fontWeight: 800,
              padding: 0,
            }}
          >
            View all →
          </button>
        </div>

        <div className="promo-grid">
          <div className="promo">
            <small>FIRST BUS BOOKING</small>
            <h3>Save up to ₹250</h3>
            <p>Use code FIRSTTRIP · T&amp;C apply</p>
            <em>✈</em>
          </div>
          <div className="promo">
            <small>WEEKEND SPECIAL</small>
            <h3>Extra 10% off</h3>
            <p>On selected intercity routes</p>
            <em>☀</em>
          </div>
          <div className="promo">
            <small>TRAVEL SMART</small>
            <h3>Pay your way</h3>
            <p>Flexible payment options</p>
            <em>◈</em>
          </div>
        </div>

        <div className="section-title">
          <div>
            <h2>Popular bus routes</h2>
            <p>Explore top destinations from your city</p>
          </div>
        </div>

        <div className="route-grid">
          {POPULAR_ROUTES.map((r) => (
            <button
              key={`${r.from}-${r.to}`}
              type="button"
              className="route"
              onClick={() => onSelectRoute(r.from, r.to)}
            >
              <b>
                {r.from} → {r.to}
              </b>
              <small>{r.meta}</small>
            </button>
          ))}
        </div>

        <div className="section-title">
          <div>
            <h2>Why book with Tripora?</h2>
            <p>Everything you need for a smoother journey</p>
          </div>
        </div>

        <div className="promo-grid">
          <div className="white-card">
            <b>🛡 Secure bookings</b>
            <p className="muted">Your booking details stay protected.</p>
          </div>
          <div className="white-card">
            <b>💺 Choose your seat</b>
            <p className="muted">Pick a window, aisle or sleeper berth.</p>
          </div>
          <div className="white-card">
            <b>☎ We&apos;re here to help</b>
            <p className="muted">Support when your journey needs it.</p>
          </div>
        </div>
      </div>
    </div>
  );
}

