import React from "react";
import "./HeroSection.css";

const HeroSection = () => {
  return (
    <section className="hero-luxury">
      <div className="hero-content">
        <div className="hero-text">
          <h1>
            A Symphony of <br /> Brilliance and Elegance
          </h1>
          <p>
            Uncover our array of precious jewels and gems — timeless allure
            meets modern design.
          </p>
          <div className="hero-buttons">
            <button className="primary-btn">Shop Now</button>
            <button className="secondary-btn">Explore Collection</button>
          </div>
        </div>

        <div className="hero-image">
          <img
            src="/image/model.png"
            alt="Luxury Jewelry"
          />
        </div>
      </div>

      {/* Feature Row */}
      <div className="hero-features">
        <div>
          <i className="fa-regular fa-gem"></i>
          <h4>Elegance</h4>
          <p>We embrace grace in simplicity and design.</p>
        </div>
        <div>
          <i className="fa-solid fa-star"></i>
          <h4>Quality</h4>
          <p>Meticulously crafted jewelry for lasting brilliance.</p>
        </div>
        <div>
          <i className="fa-solid fa-lightbulb"></i>
          <h4>Innovation</h4>
          <p>Constantly working to create modern unique pieces.</p>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
