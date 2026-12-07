export default function Header({ currentPage, user, onNavigate }) {
  const navItems = [
    { id: 'home', label: 'Bus' },
    { id: 'manage', label: 'My Trips' },
    { id: 'offers', label: 'Offers' },
    { id: 'support', label: 'Support' },
    { id: 'login', label: user ? user.phone : 'Sign in', isLogin: true },
  ];

  return (
    <header className="topbar">
      <button type="button" className="brand" onClick={() => onNavigate('home')}>
        tripora<span>.</span>
        <small>GO BEYOND ROUTINE</small>
      </button>
      <nav className="toplinks">
        {navItems.map((item) => (
          <button
            key={item.id}
            type="button"
            className={`${item.isLogin ? 'login ' : ''}${
              currentPage === item.id ? 'active' : ''
            }`.trim()}
            onClick={() => onNavigate(item.id)}
          >
            {item.label}
          </button>
        ))}
      </nav>
    </header>
  );
}
