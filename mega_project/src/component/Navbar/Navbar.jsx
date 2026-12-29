import { useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import logo from "../../assets/images/Logo.jpg";
import "./Navbar.css";
import { useDispatch, useSelector } from "react-redux";
import authServices from "../../appwrite/auth";
import { logout } from "../../store/authSlice";

function Navbar() {
  const { status, userData } = useSelector((state) => state.auth);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [logoutError, setLogoutError] = useState("");
  const [isLoggingOut, setIsLoggingOut] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const closeMenu = () => setIsMenuOpen(false);

  const handleLogout = async () => {
    setLogoutError("");
    setIsLoggingOut(true);

    try {
      await authServices.logout();
      dispatch(logout());
      closeMenu();
      navigate("/", { replace: true });
    } catch (error) {
      setLogoutError(error.message || "Unable to log out. Please try again.");
    } finally {
      setIsLoggingOut(false);
    }
  };

  return (
    <nav className="Nav-Container" aria-label="Main navigation">
      <Link to="/" className="Logo">
        <img src={logo} alt="" />
        <span>BlogSpot</span>
      </Link>
      <button
        className="mobile-menu-toggle"
        type="button"
        aria-label={isMenuOpen ? "Close navigation menu" : "Open navigation menu"}
        aria-expanded={isMenuOpen}
        aria-controls="primary-navigation"
        onClick={() => setIsMenuOpen((open) => !open)}
      >
        <span />
        <span />
        <span />
      </button>
      <div
        className={`Nav-links${isMenuOpen ? " is-open" : ""}`}
        id="primary-navigation"
      >
        <NavLink to="/" onClick={closeMenu}>Home</NavLink>
        <NavLink to="/explore" onClick={closeMenu}>Explore</NavLink>
        {status && <NavLink to="/create-blog" onClick={closeMenu}>Write</NavLink>}
        <NavLink to="/about" onClick={closeMenu}>About</NavLink>
        <NavLink to="/connect" onClick={closeMenu}>Connect</NavLink>
        
      </div>

      {status ? (
        <div className="user-actions">
          <p className="user-greeting">Hello {userData?.name || "there"}!</p>
          <button
            className="Logout-btn"
            type="button"
            onClick={handleLogout}
            disabled={isLoggingOut}
          >
            {isLoggingOut ? "Logging out..." : "Logout"}
          </button>
        </div>
      ) : (
        <div className="auth-buttons">
          <Link to="/login" className="Login-btn">
            Login
          </Link>
          <Link to="/register" className="Register-btn">
            Register
          </Link>
        </div>
      )}
      {logoutError && (
        <span className="logout-error" role="alert">
          {logoutError}
        </span>
      )}
    </nav>
  );
}

export default Navbar;