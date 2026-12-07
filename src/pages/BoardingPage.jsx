import { useEffect, useRef } from 'react';
import L from 'leaflet';
import { BOARDING_STOPS, DROP_POINTS } from '../data/mockData';

export default function BoardingPage({
  selectedStopIndex,
  dropPoint,
  onSelectStop,
  onChangeDropPoint,
  onBack,
  onContinue,
}) {
  const mapContainerRef = useRef(null);
  const mapInstanceRef = useRef(null);
  const markersRef = useRef([]);

  useEffect(() => {
    if (!mapContainerRef.current || mapInstanceRef.current) return;

    const map = L.map(mapContainerRef.current).setView([13.05, 80.16], 10);
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '© OpenStreetMap',
    }).addTo(map);

    markersRef.current = BOARDING_STOPS.map((stop) =>
      L.marker([stop.lat, stop.lon])
        .addTo(map)
        .bindPopup(`${stop.name} · ${stop.time}`)
    );

    mapInstanceRef.current = map;

    const timer = setTimeout(() => {
      map.invalidateSize();
    }, 120);

    return () => {
      clearTimeout(timer);
      map.remove();
      mapInstanceRef.current = null;
      markersRef.current = [];
    };
  }, []);

  const handleStopClick = (index) => {
    onSelectStop(index);
    const stop = BOARDING_STOPS[index];
    const map = mapInstanceRef.current;
    const marker = markersRef.current[index];
    if (map && stop) {
      map.setView([stop.lat, stop.lon], 14);
      marker?.openPopup();
    }
  };

  return (
    <div className="wrap">
      <button type="button" className="back" onClick={onBack}>
        ← Back to seats
      </button>

      <div className="steps">
        <span className="on">1. Seats</span>
        <span className="on">2. Boarding point</span>
        <span>3. Passenger</span>
        <span>4. Payment</span>
      </div>

      <div className="section-title">
        <div>
          <h2>Choose boarding &amp; drop-off points</h2>
          <p>Pick a convenient stop from the map or list</p>
        </div>
      </div>

      <div className="two-col">
        <div className="white-card">
          <div ref={mapContainerRef} className="map" />
          <div className="notice">
            Map pins are illustrative sample stops for this prototype.
          </div>
        </div>

        <div className="white-card">
          <h3>Boarding point</h3>
          <div className="stoplist">
            {BOARDING_STOPS.map((stop, idx) => (
              <div
                key={stop.name}
                className={`stop ${selectedStopIndex === idx ? 'active' : ''}`}
                onClick={() => handleStopClick(idx)}
              >
                <b>{stop.name}</b>
                <small>
                  Pickup {stop.time} · {stop.detail}
                </small>
              </div>
            ))}
          </div>

          <h3 style={{ marginTop: 20 }}>Drop-off point</h3>
          <select
            value={dropPoint}
            onChange={(e) => onChangeDropPoint(e.target.value)}
            style={{
              width: '100%',
              padding: 12,
              border: '1px solid var(--line)',
              borderRadius: 9,
            }}
          >
            {DROP_POINTS.map((point) => (
              <option key={point}>{point}</option>
            ))}
          </select>

          <button
            type="button"
            className="btn"
            style={{ width: '100%', marginTop: 18 }}
            onClick={onContinue}
          >
            CONTINUE →
          </button>
        </div>
      </div>
    </div>
  );
}

