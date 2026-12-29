
import { useState } from "react";
import "./HeroSlider.css";

function HeroSlider() {
  const [currentslide, setslide] = useState(0);

  const slides = [
    {
      id: 1,
      title: "Full Self-Driving (Supervised)",
      subtitle: "Introducing v15",
      button1: "Schedule Now",
      button2: "Learn More",
      type: "video",
      src: "/video/v15.mp4",
    },
    {
      id: 2,
      title: "Model Y",
      subtitle: "2.99 % APR Available",
      button1: "Order Now",
      button2: "Learn More",
      type: "image",
      src: "/images/ModelY.png",
    },
    {
      id: 3,
      title: "Model 3",
      subtitle: "1.99 % APR Available",
      button1: "Order Now",
      button2: "Learn More",
      type: "image",
      src: "/images/Model3.png",
    },
  ];

  const slide = slides[currentslide];

  // Move to next slide
  const nextslide = () => {
    setslide((prev) => (prev + 1) % slides.length);
  };

  // Move to previous slide
  const prevslide = () => {
    setslide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  return (
    <div className="root">
    
      <section className="hero">

        {/* Background image or video */}
        {slide.type === "video" ? (
          <video
            key={slide.id}
            className="hero-media"
            src={slide.src}
            autoPlay
            muted
            loop
            playsInline
          />
        ) : (
          <img
            key={slide.id}
            className="hero-media"
            src={slide.src}
            alt={slide.title}
          />
        )}

        {/* Dark overlay */}
        <div className="hero-overlay"></div>

        {/* Hero content */}
        <div className="hero-content">
          <h1>{slide.title}</h1>

          <p>{slide.subtitle}</p>

          <div className="hero-button">
            <button id="b1">{slide.button1}</button>
            <button id="b2">{slide.button2}</button>
          </div>
        </div>

        {/* Previous and next arrows */}
        <div className="arrow-controls">
          <button
            className="arrow prev"
            onClick={prevslide}
            aria-label="Previous slide"
          >
            &#10094;
          </button>

          <button
            className="arrow next"
            onClick={nextslide}
            aria-label="Next slide"
          >
            &#10095;
          </button>
        </div>

        {/* Slider navigation dots */}
        <div className="dots">
          {slides.map((item, index) => (
            <button
              key={item.id}
              className={
                currentslide === index ? "dot active" : "dot"
              }
              onClick={() => setslide(index)}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>
      </section>

      {/* SELF-DRIVING SECTION */}
      <section className="selfdriving">
        <div className="self-container">

          {/* Left content */}
          <div className="content-container">

            <div className="self-title">
              <h1>Full Self-Driving
              <br/>(Supervised)</h1>
              <p>V15 Rolling Out Now</p>
            </div>

            {/* Statistics */}
            <div className="stat-container">

              <div className="collison">
                <h4>7x</h4>
                <h6>Fewer Collisions</h6>
              </div>

              <div className="miles">
                <h4>12,291,234</h4>
                <h6>Miles Driven</h6>
              </div>

            </div>

            {/* Buttons */}
            <div className="button-container">
              <button id="schedule">Schedule Demo</button>
              <button id="learn-more">Learn More</button>
            </div>

          </div>

          {/* Right video */}
          <div className="video-container">
            <video
              src="/video/selfdriving.mp4"
              autoPlay
              muted
              loop
              playsInline
              controls
            />
          </div>

        </div>
      </section>
    </div>
  );
}

export default HeroSlider;
