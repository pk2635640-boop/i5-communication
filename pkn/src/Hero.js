import React from 'react';
// Use a real image from your assets folder like this:
import logo from "./Images/PKN_LOGO.png"
import "./App.css";

const Hero = () => {
  // Using a placeholder image URL for simplicity
  const heroImage = 'data:image/webp;base64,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';

  return (
    <section className="hero">
      <div className="container">
        <div className="hero-content">
          <div className="hero-text">
            <h1>Streamline Your Network Quotes</h1>
            <p>
              Weni ainply the quoting process fap fa the digital quotes
              iinfaalicure the retwork infastcture
            </p>
            <button className="get-started-button">Get Started</button>
          </div>
          <div className="hero-image">
            <img src={logo}  alt="App interface on mobile phones" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;