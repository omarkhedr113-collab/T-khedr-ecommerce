import { useState } from 'react'
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom'

export default function Navbar({ cartCount, wishlistCount, user, onLogout, searchTerm, onSearchChange }) {
  const [menuOpen, setMenuOpen] = useState(false)
  const navigate = useNavigate()
  const { pathname } = useLocation()

  return (
    <header className="navbar navbar-expand bg-body border-bottom sticky-top py-3">
      <div className="w-100">
        <div className="navbar-inner container-fluid d-flex align-items-center justify-content-between position-relative">
          <button className="navbar-menu-btn btn btn-link text-dark text-decoration-none d-flex align-items-center gap-2 text-uppercase small fw-semibold" onClick={() => setMenuOpen(!menuOpen)}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M3 6h18M3 12h18M3 18h18" strokeLinecap="round" />
            </svg>
            Menu
          </button>

          <Link to="/" className="navbar-logo navbar-brand position-absolute top-50 start-50 translate-middle d-flex align-items-center gap-2 mb-0">
            <span className="navbar-logo-ring"></span>
            <span className="navbar-logo-text">T-KHEDR</span>
          </Link>

          <div className="navbar-icons d-flex align-items-center gap-2">
            <div className="navbar-search d-flex align-items-center">
              <button className="navbar-icon-btn btn btn-light rounded-circle d-flex align-items-center justify-content-center p-0" style={{ width: '36px', height: '36px' }} onClick={() => navigate('/shop')}>
                <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                  <circle cx="11" cy="11" r="7" />
                  <path d="m20 20-3.5-3.5" strokeLinecap="round" />
                </svg>
              </button>

              {pathname === '/shop' && (
                <input
                  type="text"
                  className="navbar-search-input form-control form-control-sm ms-2"
                  style={{ width: '40px' }}
                  placeholder="Search..."
                  value={searchTerm}
                  onChange={(e) => onSearchChange(e.target.value)}
                />
              )}
            </div>

            <Link to="/shop?view=wishlist" className="navbar-icon-btn btn btn-light rounded-circle position-relative d-flex align-items-center justify-content-center p-0" style={{ width: '36px', height: '36px' }}>
              <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                <path d="M12 20.5s-7.5-4.6-9.7-9.1C.7 8 2.1 4.6 5.4 3.9c2-.4 3.9.5 5 2.1 1.1-1.6 3-2.5 5-2.1 3.3.7 4.7 4.1 3.1 7.5C19.5 15.9 12 20.5 12 20.5Z" strokeLinejoin="round" />
              </svg>
              {wishlistCount > 0 && (
                <span className="navbar-icon-badge badge rounded-pill bg-primary position-absolute top-0 start-100 translate-middle">
                  {wishlistCount}
                </span>
              )}
            </Link>

            <Link to="/cart" className="navbar-icon-btn btn btn-light rounded-circle position-relative d-flex align-items-center justify-content-center p-0" style={{ width: '36px', height: '36px' }}>
              <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                <path d="M6 6h15l-1.5 9h-12z" strokeLinejoin="round" />
                <path d="M6 6 5 2H2" strokeLinecap="round" strokeLinejoin="round" />
                <circle cx="9.5" cy="20" r="1.4" />
                <circle cx="17.5" cy="20" r="1.4" />
              </svg>
              {cartCount > 0 && (
                <span className="navbar-icon-badge badge rounded-pill bg-primary position-absolute top-0 start-100 translate-middle">
                  {cartCount}
                </span>
              )}
            </Link>

            {user ? (
              <button className="navbar-icon-btn btn btn-light rounded-circle p-0" style={{ width: '36px', height: '36px' }} onClick={onLogout}>
                <span className="navbar-user-initial d-inline-flex align-items-center justify-content-center rounded-circle bg-primary text-white fw-bold" style={{ width: '22px', height: '22px', fontSize: '11px' }}>
                  {user.email.charAt(0).toUpperCase()}
                </span>
              </button>
            ) : (
              <NavLink to="/login" className="navbar-icon-btn btn btn-light rounded-circle d-flex align-items-center justify-content-center p-0" style={{ width: '36px', height: '36px' }}>
                <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                  <circle cx="12" cy="8" r="4" />
                  <path d="M4 20c1.5-4 5-6 8-6s6.5 2 8 6" strokeLinecap="round" />
                </svg>
              </NavLink>
            )}
          </div>
        </div>

        {menuOpen && (
          <div
            className="position-absolute bg-white shadow border rounded"
            style={{ top: "100%", left: 0, width: "180px" }}
          >
            <NavLink to="/" className="d-block p-3 text-dark text-decoration-none">
              Home page
            </NavLink>
        
            <NavLink to="/cart" className="d-block p-3 text-dark text-decoration-none border-top">
              Cart
            </NavLink>
        
            {user ? (
              <button
                className="btn w-100 text-start p-3 border-top"
                onClick={() => { onLogout(); setMenuOpen(false) }}
              >
                Sign out
              </button>
            ) : (
              <NavLink to="/login" className="d-block p-3 text-dark text-decoration-none border-top">
                Sign in
              </NavLink>
            )}
          </div>
        )}        
      </div>
    </header>
  )
}
