export default function Footer({ onNavigate }) {
  return (
    <footer className="footer">
      Tripora · Your journey, made simple · Prototype experience ·{' '}
      <button
        type="button"
        onClick={() => onNavigate('operator')}
        style={{
          background: 'none',
          border: 0,
          color: 'var(--blue)',
          fontWeight: 700,
          padding: 0,
        }}
      >
        Operator Dashboard
      </button>
    </footer>
  );
}

