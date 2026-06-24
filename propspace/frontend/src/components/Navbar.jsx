import React, { useContext, useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';

const Navbar = () => {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();
  const [dropdownOpen, setDropdownOpen] = useState(false);

  const handleLogout = () => {
    logout();
    setDropdownOpen(false);
    navigate('/');
  };

  const defaultAvatar = 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=150&h=150';

  return (
    <nav className="navbar">
      <div className="container nav-container">
        <Link to="/" className="logo">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{ color: '#6366f1' }}>
            <path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>
            <polyline points="9 22 9 12 15 12 15 22"/>
          </svg>
          PropSpace
        </Link>

        <ul className="nav-links">
          <li>
            <NavLink to="/" className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>
              Marketplace
            </NavLink>
          </li>
          {user ? (
            <>
              <li>
                <NavLink to="/dashboard" className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>
                  My Listings
                </NavLink>
              </li>
              <li style={{ position: 'relative' }}>
                <div className="nav-profile" onClick={() => setDropdownOpen(!dropdownOpen)}>
                  <img 
                    src={user.avatar || defaultAvatar} 
                    alt={user.username} 
                    className="avatar" 
                    onError={(e) => { e.target.src = defaultAvatar; }}
                  />
                  <span style={{ fontSize: '0.9rem', fontWeight: 500 }}>{user.username}</span>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="6 9 12 15 18 9"></polyline>
                  </svg>
                </div>

                {dropdownOpen && (
                  <div className="glass" style={{
                    position: 'absolute',
                    top: '48px',
                    right: 0,
                    width: '180px',
                    padding: '8px',
                    zIndex: 150,
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '4px',
                    border: '1px solid rgba(255,255,255,0.12)'
                  }}>
                    <Link 
                      to="/profile" 
                      className="nav-link" 
                      style={{ padding: '8px 12px', borderRadius: '8px', display: 'block' }}
                      onClick={() => setDropdownOpen(false)}
                    >
                      Account Profile
                    </Link>
                    <button 
                      onClick={handleLogout} 
                      className="btn btn-secondary" 
                      style={{ padding: '8px 12px', justifyContent: 'flex-start', border: 'none', background: 'transparent', textAlign: 'left', width: '100%' }}
                    >
                      Log Out
                    </button>
                  </div>
                )}
              </li>
            </>
          ) : (
            <>
              <li>
                <Link to="/login" className="btn btn-secondary" style={{ padding: '8px 16px', fontSize: '0.9rem' }}>
                  Log In
                </Link>
              </li>
              <li>
                <Link to="/register" className="btn btn-primary" style={{ padding: '8px 16px', fontSize: '0.9rem' }}>
                  Sign Up
                </Link>
              </li>
            </>
          )}
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;
