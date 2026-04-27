import React, { useEffect } from 'react';
import './VibeCheck.css';

const VibeCheck = () => {
  const handleOpenChat = (e) => {
    e.preventDefault();
    window.dispatchEvent(new CustomEvent('openChatbot'));
  };

  return (
    <section id="vibe-check" className="vibe-section">
      <div className="container vibe-content">
        <div className="vibe-text">
          <h2 className="section-title">
            Find Your <span className="gradient-text">Vibe</span>
          </h2>
          <p className="vibe-description">
            Not sure where the night should take you? Our AI Vibe Maven analyzes your mood to unlock hidden, exclusive #TokaNje experiences tailored just for you. Don't settle for the usual.
          </p>
          <button className="btn-primary glow-btn" onClick={handleOpenChat}>
            Start Vibe Check
          </button>
        </div>
        <div className="vibe-visual">
          <div className="glass-orb orb-1"></div>
          <div className="glass-orb orb-2"></div>
        </div>
      </div>
    </section>
  );
};

export default VibeCheck;
