import { Link } from "react-router-dom";
import { useSelector } from "react-redux";
import "./Footer.css";

function Footer() {
  const isAuthenticated = useSelector((state) => state.auth.status);

  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-section">
          <h2>BlogSpot</h2>
          <p>
            A home for curious readers and thoughtful writers. Find an idea,
            follow it, and share what you learn.
          </p>
        </div>

        <div className="footer-section">
          <h3>Discover</h3>
          <Link to="/explore">Explore stories</Link>
          <Link to="/about">About</Link>
        </div>

        <div className="footer-section">
          <h3>Get started</h3>
          <Link to={isAuthenticated ? "/create-blog" : "/register"}>
            {isAuthenticated ? "Write a story" : "Join BlogSpot"}
          </Link>
          {!isAuthenticated && <Link to="/login">Sign in</Link>}
        </div>
      </div>

      <div className="footer-bottom">
        <p>© {new Date().getFullYear()} BlogSpot. All rights reserved.</p>
      </div>
    </footer>
  );
}

export default Footer;