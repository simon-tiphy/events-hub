import React from 'react';
import './Hero.css';

const Hero = () => {
  return (
    <section className="hero">
      <div className="hero-content container">
        <h1 className="hero-title">
          Stop Surviving.<br />
          <span className="gradient-text">Start Living.</span>
        </h1>
        <p className="hero-subtitle">
          Nairobi is calling. The city isn't an obligation—it's an experience waiting to be unlocked. Find your vibe, access the exclusive, and answer the call to <strong>#TokaNje</strong>.
        </p>
        <div className="hero-cta-group">
          <button className="btn-primary hero-btn">Explore Experiences</button>
          <a href="#vibe-check" className="btn-secondary">Check Your Vibe</a>
        </div>
        
        <div className="hero-stats">
          <div className="stat-card">
            <h3 className="stat-num">4</h3>
            <p className="stat-label">Secret Events</p>
          </div>
          <div className="stat-card">
            <h3 className="stat-num">10k+</h3>
            <p className="stat-label">Nairobians Out</p>
          </div>
          <div className="stat-card">
            <h3 className="stat-num">Infinite</h3>
            <p className="stat-label">Vibes</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
