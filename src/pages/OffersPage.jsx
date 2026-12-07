import { useEffect, useState } from 'react';
import { OFFERS } from '../data/mockData';

export default function OffersPage({ onSelectOffer }) {
  const [offers, setOffers] = useState(OFFERS);

  useEffect(() => {
    let active = true;
    fetch('/api/offers')
      .then((res) => (res.ok ? res.json() : Promise.reject()))
      .then((data) => {
        if (active && Array.isArray(data) && data.length > 0) {
          setOffers(data);
        }
      })
      .catch(() => {
        // Fallback to local mockData if backend isn't running
      });
    return () => {
      active = false;
    };
  }, []);

  return (
    <div className="wrap">
      <div className="section-title">
        <div>
          <h2>Offers &amp; deals</h2>
          <p>Click any offer to apply it and start booking</p>
        </div>
      </div>

      <div className="promo-grid">
        {offers.map((offer) => (
          <button
            key={offer.code}
            type="button"
            className="promo promo-btn"
            onClick={() => onSelectOffer(offer)}
          >
            <small>{offer.label}</small>
            <h3>{offer.title}</h3>
            <p>{offer.description}</p>
            <span className="offer-cta">Book with {offer.code} →</span>
            <em>{offer.icon}</em>
          </button>
        ))}
      </div>

      <div className="white-card" style={{ marginTop: 17 }}>
        <h3>How to redeem</h3>
        <p className="muted">
          Click any offer above to apply the promo code automatically, then
          choose your bus and complete your booking. Terms and eligibility
          depend on the connected promotion service.
        </p>
      </div>
    </div>
  );
}
