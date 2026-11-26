import React from "react";
import aboutImage from "../assets/about-couple.jpeg";

function About() {
  return (
    <section className="about-section" id="about">
      <div className="about-image">
        <img
          src={aboutImage}
          alt="Wedding photography"
        />
        <div className="image-caption">
          MOMENTS THAT LAST FOREVER
        </div>
      </div>

      <div className="about-content">
        <p className="section-subtitle">OUR STORY</p>

        <h2>
          WE DON'T JUST
          <br />
          TAKE PHOTOS.
          <br />
          <span>WE CREATE MEMORIES.</span>
        </h2>

        <p className="about-description">
          At Sankar Photography, we believe every moment deserves to be
          remembered. From beautiful weddings to personal portraits and special
          celebrations, we transform genuine emotions into timeless
          photographs.
        </p>

        <p className="about-description">
          Our passion for creativity, attention to detail and commitment to
          quality help us capture every story in its most beautiful form.
        </p>

        <a href="#services" className="about-button">
          DISCOVER OUR SERVICES →
        </a>
      </div>
    </section>
  );
}

export default About;