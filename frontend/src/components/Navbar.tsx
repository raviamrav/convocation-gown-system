import { Link, NavLink, useLocation, useNavigate } from "react-router-dom";

function Navbar() {
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const token = sessionStorage.getItem("authToken");
  const isPublicPage = ["/", "/gowns", "/order", "/about", "/contact"].includes(pathname);

  const handleLogout = () => {
    sessionStorage.removeItem("authToken");
    navigate("/login");
  };

  if (isPublicPage) {
    return (
      <header className="site-header">
        <div className="site-header__inner">
          <Link to="/" className="site-brand" aria-label="Convocation Gown Rentals home">
            <svg className="site-brand__mark" viewBox="0 0 48 42" aria-hidden="true">
              <path d="M2 13 24 3l22 10-22 10L2 13Z" fill="currentColor" />
              <path d="M10 17v11c8 7 20 7 28 0V17l-14 6-14-6Z" fill="currentColor" opacity=".82" />
              <path d="M45 15v13" stroke="#c99d4b" strokeWidth="2" />
              <circle cx="45" cy="31" r="2" fill="#c99d4b" />
            </svg>
            <span className="site-brand__text">
              <span className="site-brand__title">CONVOCATION</span>
              <span className="site-brand__subtitle">GOWN RENTALS</span>
            </span>
          </Link>

          <nav className="site-header__links" aria-label="Main navigation">
            <NavLink
              to="/"
              end
              className={({ isActive }) => `site-nav-link${isActive ? " site-nav-link--active" : ""}`}
            >
              Home
            </NavLink>
            <NavLink
              to="/gowns"
              className={({ isActive }) => `site-nav-link${isActive ? " site-nav-link--active" : ""}`}
            >
              Our Collection
            </NavLink>
            <NavLink
              to="/order"
              className={({ isActive }) => `site-nav-link${isActive ? " site-nav-link--active" : ""}`}
            >
              How It Works
            </NavLink>
            <NavLink
              to="/about"
              className={({ isActive }) => `site-nav-link${isActive ? " site-nav-link--active" : ""}`}
            >
              About
            </NavLink>
            <NavLink
              to="/contact"
              className={({ isActive }) => `site-nav-link${isActive ? " site-nav-link--active" : ""}`}
            >
              Contact
            </NavLink>
          </nav>

          <div className="site-header__actions">
            {token ? (
              <>
                <Link to="/admin" className="site-admin-link">Dashboard</Link>
                <button onClick={handleLogout} className="site-admin-logout">Logout</button>
              </>
            ) : (
              <Link to="/login" className="site-admin-link">Admin</Link>
            )}
            <Link to="/order" className="site-button">
              Place an order <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </header>
    );
  }

  if (pathname.startsWith("/admin")) {
    return (
      <header className="site-header site-header--admin">
        <div className="site-header__inner">
          <Link to="/" className="site-brand" aria-label="Convocation Gown Rentals home">
            <svg className="site-brand__mark" viewBox="0 0 48 42" aria-hidden="true">
              <path d="M2 13 24 3l22 10-22 10L2 13Z" fill="currentColor" />
              <path d="M10 17v11c8 7 20 7 28 0V17l-14 6-14-6Z" fill="currentColor" opacity=".82" />
              <path d="M45 15v13" stroke="#c99d4b" strokeWidth="2" />
              <circle cx="45" cy="31" r="2" fill="#c99d4b" />
            </svg>
            <span className="site-brand__text">
              <span className="site-brand__title">CONVOCATION</span>
              <span className="site-brand__subtitle">ADMINISTRATION</span>
            </span>
          </Link>

          <nav className="site-header__links" aria-label="Admin navigation">
            <NavLink
              to="/admin"
              end
              className={({ isActive }) => `site-nav-link${isActive ? " site-nav-link--active" : ""}`}
            >
              Dashboard
            </NavLink>
            <NavLink
              to="/admin/gowns"
              className={({ isActive }) => `site-nav-link${isActive ? " site-nav-link--active" : ""}`}
            >
              Gowns
            </NavLink>
            <NavLink
              to="/admin/orders"
              className={({ isActive }) => `site-nav-link${isActive ? " site-nav-link--active" : ""}`}
            >
              Orders
            </NavLink>
          </nav>

          <div className="site-header__actions">
            <Link to="/" className="site-admin-link">Public site</Link>
            {token && (
              <button onClick={handleLogout} className="site-button">
                Log out
              </button>
            )}
          </div>
        </div>
      </header>
    );
  }

  return (
    <nav className="bg-blue-600 text-white px-6 py-4">
      <div className="flex justify-between items-center">
        <h3 className="text-xl font-bold">
          Convocation Gown System
        </h3>
        <div className="flex justify-between items-center gap-24">
          <ul className="flex items-center space-x-6">
            <li><Link to="/" className="hover:underline">Home</Link></li>
            <li><Link to="/gowns" className="hover:underline">Gowns</Link></li>
            <li><Link to="/order" className="hover:underline">Order</Link></li>
            <li><Link to="/about" className="hover:underline">About</Link></li>
            <li><Link to="/contact" className="hover:underline">Contact</Link></li>
          </ul>
          <ul className="flex items-center space-x-6">
            <li>
              {
                token ? (
                  <div className="flex items-center gap-4">
                    <Link 
                      to="/admin"
                      className="hover:underline"
                    >
                      Dashboard
                    </Link>
                    <button
                      onClick={handleLogout}
                      className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600"
                    >
                      Logout
                    </button>
                  </div>
                ) : (
                  <Link 
                    to="/login"
                    className="hover:underline"
                  >
                    Admin
                  </Link>
                )
              }
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;