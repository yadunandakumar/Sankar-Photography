
import React from "react";

import weddingImage from "../assets/services/wedding.jpg";
import portraitImage from "../assets/services/portrait.jpg";
import eventsImage from "../assets/services/events.jpg";

const services = [
  {
    number: "01",
    title: "Wedding Photography",
    description:
      "Beautifully capturing every emotion, celebration and unforgettable moment of your special day.",
    price: "Starting at ₹15,000",
    image: weddingImage,
    imageClass: "service-photo-01"
  },
  {
    number: "02",
    title: "Portrait Photography",
    description:
      "Professional portraits that express your personality, confidence and individuality.",
    price: "Starting at ₹2,500",
    image: portraitImage,
    imageClass: "service-photo-02"
  },
  {
    number: "03",
    title: "Event Photography",
    description:
      "Preserving the excitement and memorable moments of celebrations.",
    price: "Starting at ₹5,000",
    image: eventsImage,
    imageClass: "service-photo-03"
  },
  {
    number: "04",
    title: "Commercial Photography",
    description:
      "Creative product and brand photography for your business.",
    price: "Starting at ₹4,000",
    image:
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=900&q=85",
    imageClass: "service-photo-04"
  }
];

function Services() {
  return (
    <section className="services-section" id="services">
      <div className="services-heading">
        <p className="section-subtitle">WHAT WE OFFER</p>

        <h2>
          OUR <span>SERVICES</span>
        </h2>

        <p>
          From once-in-a-lifetime celebrations to everyday moments, we turn your
          vision into timeless images.
        </p>
      </div>

      <div className="services-grid">
        {services.map((service) => (
          <div className="service-card" key={service.number}>
            <div className="service-image">
              <img
                src={service.image}
                alt={service.title}
                className={service.imageClass}
              />

              <span className="service-number">
                {service.number}
              </span>
            </div>

            <div className="service-info">
              <h3>{service.title}</h3>

              <p>{service.description}</p>

              <div className="service-bottom">
                <span>{service.price}</span>

                <a href="#booking">
                  BOOK NOW →
                </a>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Services;
