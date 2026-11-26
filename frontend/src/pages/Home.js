
import React from "react";
import heroImage from "../assets/hero/hero-optimized.webp";

function Home() {
  return (
    <section className="hero" id="home">
      <img
        className="hero-image"
        src={heroImage}
        alt=""
        aria-hidden="true"
        loading="eager"
        fetchPriority="high"
        decoding="async"
      />

      <div className="hero-overlay"></div>

      <div className="hero-content">
        <p className="hero-subtitle">
          PROFESSIONAL PHOTOGRAPHY STUDIO
        </p>

        <h1>
          WE CAPTURE
          <br />
          <span>YOUR STORIES.</span>
        </h1>

        <p className="hero-description">
          Every photograph tells a story. Let us capture your most beautiful
          moments and turn them into memories that last forever.
        </p>

        <div className="hero-buttons">
          <a href="#portfolio" className="primary-btn">
            EXPLORE PORTFOLIO
          </a>

          <a href="/booking" className="secondary-btn">
            BOOK A SESSION
          </a>
        </div>
      </div>

      <div className="hero-bottom">
        <span>EST. WITH PASSION</span>
        <span>SCROLL TO EXPLORE ↓</span>
      </div>
    </section>
  );
}

export default Home;
