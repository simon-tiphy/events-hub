import React from 'react';
import './App.css';
import Hero from './components/Hero';
import EventList from './components/EventList';
import VibeCheck from './components/VibeCheck';
import Movement from './components/Movement';
import Chatbot from './components/Chatbot';
import Footer from './components/Footer';

function App() {
  return (
    <div className="app-wrapper">
      <div className="app-bg-glow"></div>
      <div className="app-bg-glow right"></div>
      
      <header className="header">
        <div className="container header-content">
          <div className="logo">#TokaNje</div>
          <nav className="nav-links">
            <a href="#experiences">Experiences</a>
            <a href="#vibe-check">Vibe Check</a>
            <a href="#about">The Movement</a>
          </nav>
        </div>
      </header>
      
      <main className="main-content">
        <Hero />
        <EventList />
        <VibeCheck />
        <Movement />
      </main>
      
      <Footer />
      <Chatbot />
    </div>
  );
}

export default App;
