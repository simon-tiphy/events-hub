import React from 'react';
import './Movement.css';

const Movement = () => {
  return (
    <section id="about" className="movement-section">
      <div className="container">
        <div className="movement-header">
          <h2 className="section-title">
            The <span className="gradient-text">Movement</span>
          </h2>
        </div>
        
        <div className="movement-grid">
          <div className="movement-card">
            <div className="icon-wrapper">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/>
              </svg>
            </div>
            <h3>Zero Obligation</h3>
            <p>Going out shouldn't feel like a chore. We curate experiences that pull you out of the house because you genuinely don't want to miss them.</p>
          </div>
          
          <div className="movement-card">
            <div className="icon-wrapper">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M2 12h4l3-9 5 18 3-9h5"/>
              </svg>
            </div>
            <h3>High Frequency</h3>
            <p>Nairobi is pulsing with energy. #TokaNje connects you to the city's highest vibrations, from secret rooftop sunsets to underground basslines.</p>
          </div>
          
          <div className="movement-card">
            <div className="icon-wrapper">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path>
                <circle cx="9" cy="7" r="4"></circle>
                <path d="M23 21v-2a4 4 0 0 0-3-3.87"></path>
                <path d="M16 3.13a4 4 0 0 1 0 7.75"></path>
              </svg>
            </div>
            <h3>Curated Community</h3>
            <p>It's not just about the place, it's about the people. Answer the call to explore, connect, and thrive with a community that shares your vibe.</p>
          </div>
        </div>
        
        <div className="movement-cta">
          <h3 className="cta-text">Are you ready to #TokaNje?</h3>
        </div>
      </div>
    </section>
  );
};

export default Movement;
