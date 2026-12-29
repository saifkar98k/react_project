
import { Link } from "react-router-dom";
import "../ContentPages.css";

function About() {
  return (
    <div className="content-page">
      <header className="content-hero">
        <p className="content-eyebrow">About BlogSpot</p>
        <h1>Every perspective starts with a story.</h1>
        <p className="content-lede">
          BlogSpot is a home for people who are curious enough to read and
          generous enough to share what they know.
        </p>
      </header>

      <section className="content-intro">
        <div>
          <p className="section-eyebrow">Why we&apos;re here</p>
          <h2>Make room for meaningful ideas.</h2>
        </div>
        <p>
          The internet moves quickly. Good ideas deserve more than a passing
          scroll. BlogSpot gives writers a simple place to publish thoughtful
          work and gives readers a welcoming place to discover it.
        </p>
      </section>

      <section className="content-value-grid" aria-label="Our values">
        <article className="content-value-card">
          <span>01 / Curiosity</span>
          <h3>Stay open.</h3>
          <p>Explore subjects you know and perspectives you haven&apos;t met yet.</p>
        </article>
        <article className="content-value-card">
          <span>02 / Craft</span>
          <h3>Write with care.</h3>
          <p>Clear, thoughtful stories help ideas travel further.</p>
        </article>
        <article className="content-value-card">
          <span>03 / Connection</span>
          <h3>Share generously.</h3>
          <p>Every useful story can help someone see a little differently.</p>
        </article>
      </section>

      <section className="content-bottom-cta">
        <div>
          <p className="section-eyebrow">Be part of the story</p>
          <h2>There&apos;s a place for your perspective.</h2>
        </div>
        <div className="content-cta-actions">
          <Link className="content-button content-button-primary" to="/explore">
            Explore stories
          </Link>
          <Link className="content-button content-button-secondary" to="/register">
            Start writing
          </Link>
        </div>
      </section>
    </div>
  );
}

export default About;