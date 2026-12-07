import { useEffect, useState } from 'react';
import { BUSES } from '../data/mockData';

const QUICK_CHIPS = [
  'All buses',
  'AC',
  'Sleeper',
  'Semi-sleeper',
  'Live tracking',
  'Free cancellation',
];

export default function ResultsPage({
  searchParams,
  appliedOffer,
  onClearOffer,
  onModifySearch,
  onChooseBus,
}) {
  const [activeChip, setActiveChip] = useState('All buses');
  const [filters, setFilters] = useState({
    ac: true,
    sleeper: false,
    semiSleeper: false,
    liveTracking: false,
    womenFriendly: false,
    freeCancellation: false,
    before6am: false,
    morning: false,
    evening: false,
    maxPrice: 1400,
  });

  const [buses, setBuses] = useState(BUSES);
  const fromCity = searchParams.from || 'Chennai';
  const toCity = searchParams.to || 'Bengaluru';

  useEffect(() => {
    let active = true;
    fetch(
      `/api/trips?from=${encodeURIComponent(fromCity)}&to=${encodeURIComponent(
        toCity
      )}`
    )
      .then((res) => (res.ok ? res.json() : Promise.reject()))
      .then((data) => {
        if (active && Array.isArray(data) && data.length > 0) {
          setBuses(data);
        }
      })
      .catch(() => {
        // Fallback to local mockData if backend isn't running
      });
    return () => {
      active = false;
    };
  }, [fromCity, toCity]);

  const toggleFilter = (key) => {
    setFilters((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const filteredBuses = buses.filter((bus) => {
    if (bus.price > filters.maxPrice) return false;

    if (activeChip === 'AC' && !bus.isAc) return false;
    if (activeChip === 'Sleeper' && !bus.isSleeper) return false;
    if (activeChip === 'Semi-sleeper' && !bus.isSemiSleeper) return false;
    if (activeChip === 'Live tracking' && !bus.liveTracking) return false;
    if (activeChip === 'Free cancellation' && !bus.freeCancellation) return false;

    if (filters.ac && !bus.isAc) return false;
    if (filters.sleeper && !bus.isSleeper) return false;
    if (filters.semiSleeper && !bus.isSemiSleeper) return false;
    if (filters.liveTracking && !bus.liveTracking) return false;
    if (filters.womenFriendly && !bus.womenFriendly) return false;
    if (filters.freeCancellation && !bus.freeCancellation) return false;

    const timeFiltersActive =
      filters.before6am || filters.morning || filters.evening;
    if (timeFiltersActive) {
      const matchesTime =
        (filters.before6am && bus.departHour < 6) ||
        (filters.morning && bus.departHour >= 6 && bus.departHour < 12) ||
        (filters.evening && bus.departHour >= 18);
      if (!matchesTime) return false;
    }

    return true;
  });

  return (
    <div className="wrap">
      <div className="section-title">
        <div>
          <h2>
            {fromCity} → {toCity}
          </h2>
          <p>
            {searchParams.date || 'Selected date'} · {searchParams.pax} · Available
            buses
          </p>
        </div>
        <button type="button" className="chip" onClick={onModifySearch}>
          ✎ Modify search
        </button>
      </div>

      {appliedOffer && (
        <div
          className="notice"
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: 12,
          }}
        >
          <span>
            Offer applied: <b>{appliedOffer.code}</b> ({appliedOffer.title}) —
            discount will be applied at checkout.
          </span>
          <button
            type="button"
            className="chip"
            style={{ padding: '5px 10px' }}
            onClick={onClearOffer}
          >
            Remove
          </button>
        </div>
      )}

      <div className="subnav">
        {QUICK_CHIPS.map((chip) => (
          <button
            key={chip}
            type="button"
            className={`chip ${activeChip === chip ? 'active' : ''}`}
            onClick={() => setActiveChip(chip)}
          >
            {chip}
          </button>
        ))}
      </div>

      <div className="results-layout">
        <aside className="white-card filter">
          <h3>Filter buses</h3>
          <label>
            <input
              type="checkbox"
              checked={filters.ac}
              onChange={() => toggleFilter('ac')}
            />{' '}
            AC buses
          </label>
          <label>
            <input
              type="checkbox"
              checked={filters.sleeper}
              onChange={() => toggleFilter('sleeper')}
            />{' '}
            Sleeper
          </label>
          <label>
            <input
              type="checkbox"
              checked={filters.semiSleeper}
              onChange={() => toggleFilter('semiSleeper')}
            />{' '}
            Semi-sleeper
          </label>
          <label>
            <input
              type="checkbox"
              checked={filters.liveTracking}
              onChange={() => toggleFilter('liveTracking')}
            />{' '}
            Live tracking
          </label>
          <label>
            <input
              type="checkbox"
              checked={filters.womenFriendly}
              onChange={() => toggleFilter('womenFriendly')}
            />{' '}
            Women-friendly
          </label>
          <label>
            <input
              type="checkbox"
              checked={filters.freeCancellation}
              onChange={() => toggleFilter('freeCancellation')}
            />{' '}
            Free cancellation
          </label>

          <h3>Departure time</h3>
          <label>
            <input
              type="checkbox"
              checked={filters.before6am}
              onChange={() => toggleFilter('before6am')}
            />{' '}
            Before 6 AM
          </label>
          <label>
            <input
              type="checkbox"
              checked={filters.morning}
              onChange={() => toggleFilter('morning')}
            />{' '}
            6 AM – 12 PM
          </label>
          <label>
            <input
              type="checkbox"
              checked={filters.evening}
              onChange={() => toggleFilter('evening')}
            />{' '}
            6 PM – 12 AM
          </label>

          <h3>Price range</h3>
          <input
            type="range"
            min="400"
            max="2000"
            value={filters.maxPrice}
            onChange={(e) =>
              setFilters((prev) => ({
                ...prev,
                maxPrice: Number(e.target.value),
              }))
            }
            style={{ width: '100%', accentColor: 'var(--blue)' }}
          />
          <small className="muted">
            ₹400 – ₹{filters.maxPrice.toLocaleString('en-IN')}
          </small>
        </aside>

        <div>
          {filteredBuses.length === 0 ? (
            <div className="white-card center">
              <h3>No buses match these filters</h3>
              <p className="muted">
                Try adjusting your filters or increasing the maximum price.
              </p>
            </div>
          ) : (
            filteredBuses.map((bus) => (
              <article key={bus.id} className="bus-card">
                <div className="bus-top">
                  <div className="operator">
                    <div className="bus-icon">🚌</div>
                    <div>
                      <b>{bus.name}</b>
                      <small>{bus.type}</small>
                    </div>
                  </div>
                  <span className="rating">★ {bus.rating}</span>
                </div>

                <div className="times">
                  <div>
                    <b>{bus.depart}</b>
                    <small>{fromCity}</small>
                  </div>
                  <div className="duration">{bus.duration}</div>
                  <div>
                    <b>{bus.arrive}</b>
                    <small>{toCity}</small>
                  </div>
                </div>

                <div className="bus-bottom">
                  <div>
                    <span className="muted">Starting from</span>
                    <div className="price">
                      ₹{bus.price.toLocaleString('en-IN')} <small>/ person</small>
                    </div>
                    <span className="muted">{bus.amen}</span>
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <span className="seatlink">{bus.seats} seats left</span>
                    <br />
                    <button
                      type="button"
                      className="btn"
                      style={{ marginTop: 8 }}
                      onClick={() => onChooseBus(bus)}
                    >
                      VIEW SEATS
                    </button>
                  </div>
                </div>
              </article>
            ))
          )}
        </div>
      </div>
    </div>
  );
}

