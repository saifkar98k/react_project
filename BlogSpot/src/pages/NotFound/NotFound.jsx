import { Link } from "react-router-dom";
import "./NotFound.css";

function NotFound() {
  return (
    <section className="not-found">
      <p className="not-found-code">404 / PAGE NOT FOUND</p>
      <h1>This story hasn&apos;t been written yet.</h1>
      <p>
        The page may have moved, or the link may be out of date. Let&apos;s find
        something else to read.
      </p>
      <div className="not-found-actions">
        <Link to="/explore">Explore stories</Link>
        <Link to="/">Return home</Link>
      </div>
    </section>
  );
}

export default NotFound;
