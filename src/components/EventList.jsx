import React from 'react';
import EventCard from './EventCard';
import { sudoEvents } from '../data/sudoEvents';
import EventMap from './EventMap';
import './EventList.css';

const EventList = () => {
  return (
    <section id="experiences" className="events-section">
      <div className="container">
        <h2 className="section-title">
          Curated <span className="gradient-text">Experiences</span>
        </h2>
        <div className="events-grid">
          {sudoEvents.map(event => (
            <EventCard key={event.id} event={event} />
          ))}
        </div>
        
        <EventMap />
      </div>
    </section>
  );
};

export default EventList;
