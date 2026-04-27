import React from 'react';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer section-bg-dark" id="about">
      <div className="container footer-content">
        <div className="footer-brand">
          <h2 className="logo">#TokaNje</h2>
          <p className="footer-tagline">Stop Surviving. Start Living.</p>
        </div>
        
        <div className="footer-links">
          <div className="link-group">
            <h3>Explore</h3>
            <a href="#experiences">Experiences</a>
            <a href="#vibe-check">Vibe Check</a>
            <a href="#about">Community</a>
          </div>
          <div className="link-group">
            <h3>Connect</h3>
            <a href="https://instagram.com" target="_blank" rel="noopener noreferrer">Instagram</a>
            <a href="https://twitter.com" target="_blank" rel="noopener noreferrer">Twitter/X</a>
            <a href="https://tiktok.com" target="_blank" rel="noopener noreferrer">TikTok</a>
          </div>
        </div>
      </div>
      <div className="footer-bottom">
        <p>&copy; {new Date().getFullYear()} #TokaNje Campaign. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
