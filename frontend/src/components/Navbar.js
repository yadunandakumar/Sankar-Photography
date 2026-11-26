
import React from "react";

function Navbar() {
  return (
    <nav className="navbar" aria-label="Main navigation">
      <a href="/" className="logo">
        VASAVI & SANKAR<span>.</span>
        <small>PHOTOGRAPHY</small>
      </a>

      <ul className="nav-links">
        <li><a href="/">Home</a></li>
        <li><a href="/#about">About</a></li>
        <li><a href="/#services">Services</a></li>
        <li><a href="/#portfolio">Portfolio</a></li>
        <li><a href="/contact">Contact</a></li>
      </ul>

      <a href="/booking" className="nav-button">
        Book Now
      </a>
    </nav>
  );
}

export default Navbar;
