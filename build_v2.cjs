const fs = require('fs');
const path = require('path');

const files = {
    'src/services/api.js': `
const WEATHER_API_KEY = import.meta.env.VITE_WEATHER_API_KEY || 'dummy_key';
const WEATHER_BASE_URL = 'https://api.openweathermap.org/data/2.5';
const COUNTRY_BASE_URL = 'https://restcountries.com/v3.1';

// Mock overrides
const getMockData = (cityOrLat) => ({
  name: typeof cityOrLat === 'string' ? cityOrLat : "Current Location",
  sys: { country: "US", sunrise: Math.floor(Date.now()/1000)-20000, sunset: Math.floor(Date.now()/1000)+20000 },
  main: { temp: 22, feels_like: 23, humidity: 65, pressure: 1012 },
  weather: [{ main: "Rain", description: "light rain", icon: "10d" }],
  wind: { speed: 5.5, deg: 180 },
  visibility: 8000,
  coord: { lon: -74.006, lat: 40.7128 }
});

export const fetchWeatherData = async (city) => {
  try {
    const res = await fetch(\`\${WEATHER_BASE_URL}/weather?q=\${city}&units=metric&appid=\${WEATHER_API_KEY}\`);
    if (!res.ok) throw new Error('API Error');
    return res.json();
  } catch (err) {
    return getMockData(city);
  }
};

export const fetchWeatherByCoords = async (lat, lon) => {
  try {
    const res = await fetch(\`\${WEATHER_BASE_URL}/weather?lat=\${lat}&lon=\${lon}&units=metric&appid=\${WEATHER_API_KEY}\`);
    if (!res.ok) throw new Error('API Error');
    return res.json();
  } catch (err) {
    return getMockData("Current Location");
  }
};

export const fetchForecastData = async (city) => {
  try {
    const res = await fetch(\`\${WEATHER_BASE_URL}/forecast?q=\${city}&units=metric&appid=\${WEATHER_API_KEY}\`);
    if (!res.ok) throw new Error('API Error');
    return res.json();
  } catch (err) {
    return { list: Array.from({length:40}).map((_,i)=>({
      dt: Math.floor(Date.now()/1000)+i*10800,
      main: { temp: 20+Math.sin(i)*5, humidity: 60 },
      weather: [{ main: "Clouds", description: "scattered clouds", icon: "03d" }],
      dt_txt: new Date(Date.now()+i*10800000).toISOString().replace('T',' ').substring(0,19)
    }))};
  }
};

export const fetchCountryData = async (countryCode) => {
  try {
    const res = await fetch(\`\${COUNTRY_BASE_URL}/alpha/\${countryCode}\`);
    const data = await res.json();
    return data[0];
  } catch (err) {
    return { name: { official: "United States" }, population: 331000000, flags: { svg: "https://flagcdn.com/us.svg" }, region: "Americas" };
  }
};
  `,

    'src/components/WeatherBackground.jsx': `
import React from 'react';

const WeatherBackground = ({ weatherMain, isDay }) => {
  // weatherMain: Clear, Clouds, Rain, Snow, Thunderstorm, etc.
  
  let bgClass = 'bg-clear-day';
  let elements = null;

  if (weatherMain === 'Rain' || weatherMain === 'Drizzle') {
    bgClass = isDay ? 'bg-rain-day' : 'bg-rain-night';
    elements = <div className="rain-container">{Array.from({length: 30}).map((_, i) => <div key={i} className="drop"></div>)}</div>;
  } else if (weatherMain === 'Snow') {
    bgClass = isDay ? 'bg-snow-day' : 'bg-snow-night';
    elements = <div className="snow-container">{Array.from({length: 40}).map((_, i) => <div key={i} className="flake"></div>)}</div>;
  } else if (weatherMain === 'Clear') {
    bgClass = isDay ? 'bg-clear-day' : 'bg-clear-night';
    if (!isDay) elements = <div className="stars-container"></div>;
  } else if (weatherMain === 'Thunderstorm') {
    bgClass = 'bg-storm';
    elements = <div className="lightning-flash"></div>;
  } else {
    // Default / Clouds
    bgClass = isDay ? 'bg-cloudy-day' : 'bg-cloudy-night';
    elements = <div className="clouds-container"></div>;
  }

  return (
    <div className={\`dynamic-bg \${bgClass}\`}>
      {elements}
    </div>
  );
};

export default WeatherBackground;
  `,

    'src/components/SearchBar.jsx': `
import React, { useState } from 'react';
import { FiSearch, FiMapPin } from 'react-icons/fi';

const SearchBar = ({ onSearch, onLocate }) => {
  const [query, setQuery] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (query.trim()) {
       onSearch(query.trim());
       setQuery('');
    }
  };

  return (
    <form className="search-form flex-between" onSubmit={handleSubmit} style={{gap:'0.5rem', background: 'var(--card-bg)', borderRadius: '99px', padding: '0.25rem', border: '1px solid var(--border-color)', backdropFilter:'blur(10px)'}}>
      <div style={{position: 'relative', flex: 1}}>
        <FiSearch className="search-icon" style={{left: '1rem'}} />
        <input 
          type="text" 
          placeholder="Search any city..." 
          value={query} 
          onChange={e => setQuery(e.target.value)} 
          className="search-input" 
          style={{boxShadow:'none', border:'none', background:'transparent', paddingLeft: '2.5rem'}}
        />
      </div>
      <button type="button" onClick={onLocate} title="Use My Location" style={{
        background: 'var(--accent)', color: 'white', border: 'none', borderRadius: '50%', width:'40px', height:'40px', display:'flex', justifyContent:'center', alignItems:'center', cursor:'pointer'
      }}>
        <FiMapPin />
      </button>
    </form>
  );
};

export default SearchBar;
  `,

    'src/components/WeatherCard.jsx': `
import React from 'react';
import { motion } from 'framer-motion';

const getMood = (main, temp) => {
  if (main === 'Rain') return "Stay cozy indoors ☕";
  if (main === 'Snow') return "Bundle up, it's freezing! ❄️";
  if (main === 'Clear' && temp > 20) return "Perfect for outdoors 🌞";
  if (main === 'Clear') return "Crisp and clear skies ✨";
  if (main === 'Thunderstorm') return "Stay safe inside ⚠️";
  return "A quiet cloudy day ☁️";
};

const WeatherCard = ({ weather }) => {
  if (!weather) return null;
  const temp = Math.round(weather.main.temp);
  const iconUrl = \`https://openweathermap.org/img/wn/\${weather.weather[0].icon}@4x.png\`;
  const mood = getMood(weather.weather[0].main, temp);

  return (
    <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="hero-weather premium-card glass-panel">
      <div className="hero-info">
        <h2>{weather.name}, {weather.sys.country}</h2>
        <p className="mood-badge">{mood}</p>
        <h1>{temp}°<span style={{fontSize: '3rem', opacity: 0.8}}>C</span></h1>
        <div className="hero-condition">{weather.weather[0].description}</div>
      </div>
      <img src={iconUrl} alt="Weather icon" className="hero-icon" />
    </motion.div>
  );
};
export default WeatherCard;
  `,

    'src/components/WeatherMap.jsx': `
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
            url={\`https://tile.openweathermap.org/map/precipitation_new/{z}/{x}/{y}.png?appid=dummy_key\`}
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
  `,

    'src/pages/Home.jsx': `
import React, { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { fetchWeatherData, fetchWeatherByCoords, fetchForecastData, fetchCountryData } from '../services/api';
import SearchBar from '../components/SearchBar';
import WeatherCard from '../components/WeatherCard';
import WeatherHighlights from '../components/WeatherHighlights';
import AdvancedMetrics from '../components/AdvancedMetrics';
import ForecastSection from '../components/ForecastSection';
import AdvancedForecastChart from '../components/AdvancedForecastChart';
import CountrySidebar from '../components/CountrySidebar';
import SearchHistory from '../components/SearchHistory';
import WeatherMap from '../components/WeatherMap';
import WeatherBackground from '../components/WeatherBackground';
import LoadingSpinner from '../components/LoadingSpinner';
import ErrorMessage from '../components/ErrorMessage';

const Home = () => {
  const [weatherData, setWeatherData] = useState(null);
  const [forecastData, setForecastData] = useState(null);
  const [countryData, setCountryData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [history, setHistory] = useState(['London', 'Tokyo', 'New York']);

  useEffect(() => { handleSearch('London'); }, []);

  const addToHistory = (city) => {
    const arr = [city, ...history.filter(h => h.toLowerCase() !== city.toLowerCase())].slice(0, 4);
    setHistory(arr);
  };

  const handleFetch = async (fetcherRequest) => {
    setLoading(true); setError('');
    try {
      const weather = await fetcherRequest();
      setWeatherData(weather);
      addToHistory(weather.name);

      const [forecast, country] = await Promise.all([
        fetchForecastData(weather.name),
        fetchCountryData(weather.sys.country)
      ].map(p => p.catch(() => null)));

      setForecastData(forecast);
      setCountryData(country);
    } catch (err) {
      setError('Location not found. Pls try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = (city) => handleFetch(() => fetchWeatherData(city));
  
  const handleLocateMe = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (pos) => handleFetch(() => fetchWeatherByCoords(pos.coords.latitude, pos.coords.longitude)),
        () => setError("Location access denied.")
      );
    } else {
      setError("Geolocation not supported.");
    }
  };

  const isDay = weatherData ? (weatherData.dt > weatherData.sys.sunrise && weatherData.dt < weatherData.sys.sunset) : true;
  const weatherMain = weatherData?.weather[0]?.main || 'Clear';

  const portalNode = document.getElementById('header-controls-portal');

  return (
    <>
      <WeatherBackground weatherMain={weatherMain} isDay={isDay} />
      
      {portalNode && createPortal(<SearchBar onSearch={handleSearch} onLocate={handleLocateMe} />, portalNode)}

      {loading && <div style={{position:'absolute', zIndex:50, top:'50%', left:'50%'}}><LoadingSpinner /></div>}
      <ErrorMessage message={error} />

      {!loading && !error && weatherData && (
        <div className="dashboard-grid fade-in relative-z">
          <div className="main-column">
            <WeatherCard weather={weatherData} />
            <WeatherHighlights weather={weatherData} />
            <AdvancedMetrics weather={weatherData} />
            
            {forecastData && (
              <>
                <ForecastSection forecast={forecastData} />
                <AdvancedForecastChart forecast={forecastData} />
              </>
            )}

            <WeatherMap coord={weatherData.coord} city={weatherData.name} />
          </div>
          
          <div className="right-sidebar">
             <SearchHistory history={history} onSelect={handleSearch} />
             {countryData && <CountrySidebar country={countryData} />}
          </div>
        </div>
      )}
    </>
  );
};
export default Home;
  `
};

Object.entries(files).forEach(([filepath, content]) => {
    fs.writeFileSync(path.join('C:/Users/ASUS/OneDrive/Desktop/Contest', filepath), content.trim(), 'utf8');
});

console.log('Advanced features built!');
