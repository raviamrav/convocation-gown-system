import { Link, Outlet, useLocation } from "react-router-dom";
import Navbar from "../components/Navbar";
import "../styles/publicSite.css";

function MainLayout() {
  const { pathname } = useLocation();
  const isPublicSite = ["/", "/gowns", "/order", "/about", "/contact"].includes(pathname);

  return (
    <div className={isPublicSite ? "public-site flex flex-col min-h-screen" : "flex flex-col min-h-screen"}>
      <Navbar />

      <main className={isPublicSite ? "site-main" : "flex-grow max-w-5xl mx-auto p-6"}>
        <Outlet />
      </main>

      {isPublicSite ? (
        <footer className="site-footer">
          <div className="site-footer__inner">
            <div className="site-footer__top">
              <div>
                <Link to="/" className="site-footer__brand">Convocation Gown Rentals</Link>
                <p className="site-footer__note">
                  Browse available gowns and submit a rental order for your
                  convocation.
                </p>
              </div>
              <nav className="site-footer__links" aria-label="Footer navigation">
                <Link to="/">Home</Link>
                <Link to="/gowns">Our Collection</Link>
                <Link to="/order">Place an Order</Link>
                <Link to="/about">About</Link>
                <Link to="/contact">Contact</Link>
              </nav>
            </div>
            <div className="site-footer__bottom">
              © {new Date().getFullYear()} Convocation Gown Rental System
            </div>
          </div>
        </footer>
      ) : (
        <footer className="bg-gray-100 text-center py-6 mt-auto">
          <div className="max-w-5xl mx-auto px-6">
            <p className="text-gray-600 text-sm">
              &copy; {new Date().getFullYear()} <strong>Convocation Gown System</strong> |
              Developed by <strong>Ravivarma Singaravelu</strong>
            </p>

            <div className="text-gray-500 text-xs mt-2 space-y-1">
              <p>
                <strong>Legal Notice:</strong> Residential address withheld for privacy;
                available upon request for verification. | <strong>Location:</strong> 01589 Riesa, Sachsen, Germany
              </p>
              <p>
                <strong>Contact:</strong> raviamrav@yahoo.com | <strong>Privacy:</strong> GDPR Compliant
              </p>
              <p className="italic pt-2">
                This project is a non-commercial portfolio piece used to demonstrate
                Full-Stack Engineering skills.
              </p>
              <p className="italic pt-2">
                Check out my{" "}
                <a href="https://priyamfoods.vercel.app/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">
                  Priyam Foods
                </a>
              </p>
            </div>
          </div>
        </footer>
      )}
    </div>
  );
}

export default MainLayout;