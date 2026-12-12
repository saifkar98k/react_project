
import { NavLink, Link } from "react-router-dom";
import "./Navbar.css";

function Navbar() {
  return (
    <nav className="navbar">

    
      <div className="logo-container">
        <Link to="/">
          <img src="/images/Tesla.png" alt="Tesla Logo" />
        </Link>
      </div>

      {/* Navigation Links */}
      <ul className="nav-links">
        <li><NavLink to="/vehicles">Vehicles</NavLink></li>
        <li><NavLink to="/energy">Energy</NavLink></li>
        <li><NavLink to="/charging">Charging</NavLink></li>
        <li><NavLink to="/robotaxi">Robotaxi</NavLink></li>
        <li><NavLink to="/semi">Semi</NavLink></li>
        <li><NavLink to="/discover">Discover</NavLink></li>

        <li>
          <a
            href="https://shop.tesla.com/"
            target="_blank"
            rel="noreferrer"
          >
            Shop
          </a>
        </li>
      </ul>

      {/* Right Side Icons */}
      <div className="nav-icons">

        {/* Support Icon */}
        <a href="https://www.tesla.com/support" aria-label="Support">
          <svg viewBox="0 0 24 24">
            <path fill="currentColor" d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20m0 18a8 8 0 1 1 0-16 8 8 0 0 1 0 16m0-14a4 4 0 0 0-4 4h2a2 2 0 1 1 3.2 1.6c-1.1.8-2.2 1.5-2.2 3.4h2c0-1 .4-1.4 1.4-2.1A4 4 0 0 0 12 6m-1 11h2v2h-2z" />
          </svg>
        </a>

        {/* Language Icon */}
        <a href="#" aria-label="Language and location">
          <svg viewBox="0 0 24 24">
            <path fill="currentColor" d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20M4 12c0-.7.1-1.4.3-2h3.3a15 15 0 0 0 0 4H4.3c-.2-.6-.3-1.3-.3-2m1.2 4h2.8c.4 1.7 1.1 3.2 2 4.3A8 8 0 0 1 5.2 16M8 8H5.2a8 8 0 0 1 4.8-4.3C9.1 4.8 8.4 6.3 8 8m4 12c-1-1.2-1.7-2.6-2.1-4h4.2c-.4 1.4-1.1 2.8-2.1 4m2.5-6h-5c-.2-1.3-.2-2.7 0-4h5c.2 1.3.2 2.7 0 4m-.4-6h-4.2c.4-1.4 1.1-2.8 2.1-4 1 1.2 1.7 2.6 2.1 4m1.7 12.3c.9-1.1 1.6-2.6 2-4h2.8a8 8 0 0 1-4.8 4.3m2.3-6a15 15 0 0 0 0-4h3.3a8 8 0 0 1 0 4zm-.3-6c-.4-1.7-1.1-3.2-2-4.3A8 8 0 0 1 18.8 8z" />
          </svg>
        </a>

        {/* Account Icon */}
        <a href="https://www.tesla.com/teslaaccount" aria-label="Account">
          <svg viewBox="0 0 24 24">
            <path fill="currentColor" d="M12 12a5 5 0 1 0 0-10 5 5 0 0 0 0 10m0 2c-4.4 0-8 2.2-8 5v3h16v-3c0-2.8-3.6-5-8-5" />
          </svg>
        </a>

      </div>

    </nav>
  );
}

export default Navbar;
