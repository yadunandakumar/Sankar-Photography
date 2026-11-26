
import React, { useState, useEffect } from "react";

import wedding1 from "../assets/portfolio/wedding-1.jpg";
import wedding2 from "../assets/portfolio/wedding-2.jpg";

import portrait1 from "../assets/portfolio/portrait-1.jpg";
import portrait2 from "../assets/portfolio/portrait-2.jpg";

import events1 from "../assets/portfolio/events-1.jpg";
import events2 from "../assets/portfolio/events-2.jpg";

const portfolioItems = [
  {
    id: 1,
    title: "The Wedding Story",
    category: "Wedding",
    image: wedding1
  },
  {
    id: 2,
    title: "Golden Hour Portrait",
    category: "Portrait",
    image: portrait1
  },
  {
    id: 3,
    title: "Celebration Moments",
    category: "Events",
    image: events1
  },
  {
    id: 4,
    title: "Creative Product",
    category: "Commercial",
    image:
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=1000&q=85"
  },
  {
    id: 5,
    title: "Forever Together",
    category: "Wedding",
    image: wedding2
  },
  {
    id: 6,
    title: "Personal Expression",
    category: "Portrait",
    image: portrait2
  },
  {
    id: 7,
    title: "Special Occasions",
    category: "Events",
    image: events2
  },
  {
    id: 8,
    title: "Brand Photography",
    category: "Commercial",
    image:
      "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=1000&q=85"
  }
];

const categories = ["All", "Wedding", "Portrait", "Events", "Commercial"];

function Portfolio() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [selectedImage, setSelectedImage] = useState(null);

  useEffect(() => {
    function handleKeyDown(event) {
      if (event.key === "Escape") {
        setSelectedImage(null);
      }
    }

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  const filteredItems =
    activeCategory === "All"
      ? portfolioItems
      : portfolioItems.filter(
          (item) => item.category === activeCategory
        );

  return (
    <section className="portfolio-section" id="portfolio">
      <div className="portfolio-heading">
        <p className="section-subtitle">OUR CREATIVE WORK</p>

        <h2>
          SELECTED <span>PORTFOLIO</span>
        </h2>

        <p>
          A collection of moments, emotions and stories captured through our
          lens.
        </p>
      </div>

      <div className="portfolio-filters" aria-label="Portfolio categories">
        {categories.map((category) => (
          <button
            key={category}
            className={
              activeCategory === category
                ? "filter-btn active"
                : "filter-btn"
            }
            onClick={() => setActiveCategory(category)}
            aria-pressed={activeCategory === category}
          >
            {category}
          </button>
        ))}
      </div>

      <div className="portfolio-grid">
        {filteredItems.map((item) => (
          <div
            className="portfolio-card"
            key={item.id}
            onClick={() => setSelectedImage(item)}
            onKeyDown={(event) => {
              if (event.key === "Enter" || event.key === " ") {
                event.preventDefault();
                setSelectedImage(item);
              }
            }}
            role="button"
            tabIndex={0}
          >
            <img src={item.image} alt={item.title} />

            <div className="portfolio-overlay">
              <span>{item.category}</span>
              <h3>{item.title}</h3>
              <p>VIEW IMAGE ↗</p>
            </div>
          </div>
        ))}
      </div>

      <div className="portfolio-note">
        EVERY FRAME TELLS A STORY.
      </div>

      {selectedImage && (
        <div
          className="lightbox"
          onClick={() => setSelectedImage(null)}
          role="presentation"
        >
          <button
            className="lightbox-close"
            onClick={() => setSelectedImage(null)}
            aria-label="Close image"
            type="button"
          >
            ×
          </button>

          <div
            className="lightbox-content"
            onClick={(event) => event.stopPropagation()}
            role="presentation"
          >
            <img
              src={selectedImage.image}
              alt={selectedImage.title}
            />

            <h3>{selectedImage.title}</h3>
            <p>{selectedImage.category} Photography</p>
          </div>
        </div>
      )}
    </section>
  );
}

export default Portfolio;
