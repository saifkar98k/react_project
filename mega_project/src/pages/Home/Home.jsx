import { Link } from "react-router-dom";
import { useSelector } from "react-redux";
import heroVideo from "../../assets/video/hero-media.mp4";
import "./Home.css";

function Home() {
  const isAuthenticated = useSelector((state) => state.auth.status);
  const playHeroVideo =
    typeof window !== "undefined" &&
    !window.matchMedia("(prefers-reduced-motion: reduce)").matches &&
    !window.matchMedia("(max-width: 640px)").matches;

  return (
    <>
      <section className="home-hero">
        <video
          className="home-hero-video"
          src={playHeroVideo ? heroVideo : undefined}
          autoPlay={playHeroVideo}
          muted
          loop
          playsInline
          preload="none"
          aria-hidden="true"
        />
        <div className="home-hero-overlay" />
        <div className="home-hero-content">
          <p className="home-eyebrow">A place for curious minds</p>
          <h1>
            Stories worth
            <br />
            <em>sharing.</em>
          </h1>
          <p className="home-hero-description">
            Find new perspectives, follow your curiosity, and share the ideas
            that matter to you.
          </p>
          <div className="home-hero-actions">
            <Link to="/explore" className="home-button home-button-primary">
              Explore stories <span aria-hidden="true">↗</span>
            </Link>
            <Link
              to={isAuthenticated ? "/create-blog" : "/register"}
              className="home-button home-button-secondary"
            >
              {isAuthenticated ? "Write a story" : "Join the community"}
            </Link>
          </div>
          <p className="home-hero-note">Read at your pace. Write in your voice.</p>
        </div>
      </section>

      <section className="home-discover">
        <div className="home-section-heading">
          <p className="section-eyebrow">Made for the curious</p>
          <h2>There&apos;s always another point of view.</h2>
          <p>
            BlogSpot brings readers and writers together around the stories,
            lessons, and interests that make us think.
          </p>
        </div>

        <div className="home-value-grid">
          <article className="home-value-card">
            <span className="value-number">01</span>
            <h3>Explore ideas</h3>
            <p>Browse fresh stories and find a perspective you haven&apos;t heard.</p>
          </article>
          <article className="home-value-card">
            <span className="value-number">02</span>
            <h3>Make it yours</h3>
            <p>Write about what you know, what you love, or what you&apos;re learning.</p>
          </article>
          <article className="home-value-card">
            <span className="value-number">03</span>
            <h3>Keep learning</h3>
            <p>Every story is a chance to discover something new.</p>
          </article>
        </div>
      </section>

      <section className="home-write-cta">
        <div>
          <p className="section-eyebrow">Your voice belongs here</p>
          <h2>Have a story to tell?</h2>
          <p>Start with an idea. We&apos;ll give it a place to grow.</p>
        </div>
        <Link
          to={isAuthenticated ? "/create-blog" : "/register"}
          className="home-button home-button-light"
        >
          Start writing <span aria-hidden="true">↗</span>
        </Link>
      </section>
    </>
  );
}

export default Home;