import React from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';

// Fix leaflet icon
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

const RecenterMap = ({ lat, lon }) => {
  const map = useMap();
  map.setView([lat, lon], 10);
  return null;
};

const WeatherMap = ({ coord, city }) => {
  if (!coord) return null;
  
  return (
    <div className="premium-card map-container" style={{ marginTop: '2rem', padding: '1rem', height: '350px' }}>
      <h3 className="section-title" style={{ paddingLeft: '1rem' }}>Live Interactive Map</h3>
      <div style={{ height: '260px', borderRadius: '16px', overflow: 'hidden' }}>
        <MapContainer center={[coord.lat, coord.lon]} zoom={10} style={{ height: '100%', width: '100%' }}>
          <TileLayer
            url="https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png"
            attribution="&copy; OpenStreetMap"
          />
          {/* Mocking Weather Layer via OWM */}
          <TileLayer
            url={`https://tile.openweathermap.org/map/precipitation_new/{z}/{x}/{y}.png?appid=dummy_key`}
            opacity={0.5}
          />
          <Marker position={[coord.lat, coord.lon]}>
            <Popup>{city}</Popup>
          </Marker>
          <RecenterMap lat={coord.lat} lon={coord.lon} />
        </MapContainer>
      </div>
    </div>
  );
};

export default WeatherMap;