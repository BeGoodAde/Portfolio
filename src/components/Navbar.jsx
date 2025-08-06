import { Link, useLocation } from 'react-router-dom';
import './Navbar.css';

function Navbar() {
  const location = useLocation();

  const navItems = [
    { path: '/', label: 'Home' },
    { path: '/about', label: 'About' },
    { path: '/projects', label: 'Projects' },
    { path: '/cv', label: 'CV' },
    { path: '/contact', label: 'Contact' },
    { path: '/github', label: 'GitHub', hasExternal: true }
  ];

  return (
    <nav className="navbar">
      <div className="nav-container">
        <Link to="/" className="nav-logo">
          Portfolio
        </Link>
        
        <div className="nav-menu">
          {navItems.map((item) => (
            item.hasExternal ? (
              <div key={item.path} className="nav-item-group">
                <Link
                  to={item.path}
                  className={`nav-link ${location.pathname === item.path ? 'active' : ''}`}
                  style={{
                    background: location.pathname === item.path ? 'var(--text-accent)' : 'transparent',
                    color: location.pathname === item.path ? 'white' : 'var(--text-secondary)',
                    fontWeight: '600'
                  }}
                >
                  {item.label}
                </Link>
                <a
                  href="https://github.com/BeGoodAde"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="nav-link external-mini"
                  title="Visit GitHub Profile"
                  style={{
                    background: 'var(--text-accent)',
                    color: 'white',
                    padding: '0.5rem 0.75rem',
                    marginLeft: '0.25rem',
                    minWidth: 'auto',
                    borderRadius: '8px',
                    fontSize: '0.85rem'
                  }}
                >
                  Visit
                </a>
              </div>
            ) : (
              <Link
                key={item.path}
                to={item.path}
                className={`nav-link ${location.pathname === item.path ? 'active' : ''}`}
              >
                {item.label}
              </Link>
            )
          ))}
        </div>
      </div>
    </nav>
  );
}

export default Navbar;