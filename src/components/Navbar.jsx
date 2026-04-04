import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import './Navbar.css';

export default function Navbar() {
  const { cartCount } = useCart();
  const { currentUser, logout } = useAuth();
  const { addToast } = useToast();
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [profileOpen, setProfileOpen] = useState(false);
  const navigate = useNavigate();

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/shop?search=${encodeURIComponent(searchQuery.trim())}`);
      setSearchOpen(false);
      setSearchQuery('');
    }
  };

  async function handleLogout() {
    try {
      await logout();
      addToast('Logged out successfully', 'success');
      navigate('/');
    } catch (error) {
      addToast('Failed to log out', 'error');
    }
  }

  return (
    <nav className="navbar" id="main-navbar">
      <div className="navbar-inner">
        <Link to="/" className="navbar-logo" id="navbar-logo">
          <img src="/Untitled.png" alt="Ghorer Moshla Logo" className="brand-logo" />
        </Link>

        <div className={`navbar-links ${menuOpen ? 'open' : ''}`}>
          <Link to="/" className="nav-link" id="nav-home" onClick={() => setMenuOpen(false)}>Home</Link>
          <Link to="/shop" className="nav-link" id="nav-shop" onClick={() => setMenuOpen(false)}>Shop</Link>
          <Link to="/wishlist" className="nav-link" id="nav-wishlist" onClick={() => setMenuOpen(false)}>Wishlist</Link>
          <Link to="/contact" className="nav-link" id="nav-contact" onClick={() => setMenuOpen(false)}>Contact</Link>
        </div>

        <div className="navbar-actions">
          <button className="icon-btn search-toggle" id="search-toggle" onClick={() => setSearchOpen(!searchOpen)} aria-label="Search">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="11" cy="11" r="8" /><line x1="21" y1="21" x2="16.65" y2="16.65" />
            </svg>
          </button>

          <Link to="/cart" className="icon-btn cart-btn" id="nav-cart">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z" /><line x1="3" y1="6" x2="21" y2="6" /><path d="M16 10a4 4 0 01-8 0" />
            </svg>
            {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
          </Link>

          <div className="user-nav">
            {currentUser ? (
              <div className="profile-dropdown-container">
                <button 
                  className="icon-btn profile-btn" 
                  onClick={() => setProfileOpen(!profileOpen)}
                  aria-label="Profile"
                >
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2" /><circle cx="12" cy="7" r="4" />
                  </svg>
                </button>
                {profileOpen && (
                  <div className="profile-dropdown">
                    <div className="dropdown-header">
                      <p className="user-name">{currentUser.displayName || 'User'}</p>
                      <p className="user-email">{currentUser.email}</p>
                    </div>
                    <div className="dropdown-divider"></div>
                    <Link to="/orders" className="dropdown-item" onClick={() => setProfileOpen(false)}>
                      My Orders
                    </Link>
                    {/* Admin link - showing for everyone for now so you can test, we can restrict later */}
                    {currentUser?.email === 'tasjidhasansafayet@gmail.com' && (
                      <Link to="/admin" className="dropdown-item" onClick={() => setProfileOpen(false)}>
                        Admin Dashboard
                      </Link>
                    )}
                    <div className="dropdown-divider"></div>
                    <button onClick={handleLogout} className="dropdown-item logout-btn">
                      Logout
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <Link to="/login" className="btn btn-outline btn-sm login-link">Login</Link>
            )}
          </div>

          <button className="icon-btn hamburger" id="hamburger-menu" onClick={() => setMenuOpen(!menuOpen)} aria-label="Menu">
            <span className={`hamburger-line ${menuOpen ? 'open' : ''}`}></span>
          </button>
        </div>
      </div>

      <div className={`search-bar-container ${searchOpen ? 'open' : ''}`}>
        <form onSubmit={handleSearch} className="search-form">
          <input
            type="text"
            className="search-input"
            id="search-input"
            placeholder="Search for spices, oils, ghee..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            autoFocus={searchOpen}
          />
          <button type="submit" className="search-submit" id="search-submit">Search</button>
        </form>
      </div>
    </nav>
  );
}
