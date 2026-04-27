import React, { useEffect } from 'react';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import { sudoEvents } from '../data/sudoEvents';
import L from 'leaflet';
import './EventMap.css';

// Fix Leaflet marker icon issues with Vite
import markerIcon2x from 'leaflet/dist/images/marker-icon-2x.png';
import markerIcon from 'leaflet/dist/images/marker-icon.png';
import markerShadow from 'leaflet/dist/images/marker-shadow.png';

delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconUrl: markerIcon,
  iconRetinaUrl: markerIcon2x,
  shadowUrl: markerShadow,
});

const customIcon = new L.Icon({
  iconUrl: markerIcon,
  iconRetinaUrl: markerIcon2x,
  shadowUrl: markerShadow,
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41]
});

const EventMap = () => {
  // Nairobi general coordinates
  const nairobiCenter = [-1.2921, 36.8219];

  return (
    <div className="event-map-wrapper">
      <MapContainer 
        center={nairobiCenter} 
        zoom={11} 
        scrollWheelZoom={false}
        className="leaflet-container-custom"
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>'
          url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
        />
        
        {sudoEvents.map(event => (
          <Marker 
            key={event.id} 
            position={event.coordinates}
            icon={customIcon}
          >
            <Popup className="custom-popup">
              <div className="popup-content">
                <img src={event.image} alt={event.title} className="popup-img" />
                <h4>{event.title}</h4>
                <p>{event.location}</p>
              </div>
            </Popup>
          </Marker>
        ))}
      </MapContainer>
    </div>
  );
};

export default EventMap;
