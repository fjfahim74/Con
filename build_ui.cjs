const fs = require('fs');
const path = require('path');

const files = {
  'src/styles/global.css': `
@import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@300;400;500;600;700;800&display=swap');

:root {
  --bg-primary: #f8fafc;
  --bg-secondary: #ffffff;
  --text-primary: #0f172a;
  --text-secondary: #64748b;
  --border-color: rgba(0, 0, 0, 0.08);
  --card-bg: rgba(255, 255, 255, 0.6);
  --card-shadow: 0 10px 30px -10px rgba(0,0,0,0.05);
  --accent: #3b82f6;
  --accent-light: #eff6ff;
  --gradient-main: linear-gradient(135deg, #3b82f6, #8b5cf6);
}

[data-theme='dark'] {
  --bg-primary: #020617;
  --bg-secondary: #0f172a;
  --text-primary: #f8fafc;
  --text-secondary: #94a3b8;
  --border-color: rgba(255, 255, 255, 0.08);
  --card-bg: rgba(15, 23, 42, 0.6);
  --card-shadow: 0 20px 40px -10px rgba(0,0,0,0.3);
  --accent: #60a5fa;
  --accent-light: rgba(59, 130, 246, 0.1);
  --gradient-main: linear-gradient(135deg, #3b82f6 0%, #2dd4bf 100%);
}

* { box-sizing: border-box; margin: 0; padding: 0; }

body {
  font-family: 'Plus Jakarta Sans', sans-serif;
  background-color: var(--bg-primary);
  color: var(--text-primary);
  transition: background-color 0.4s ease, color 0.4s ease;
  min-height: 100vh;
  overflow-x: hidden;
}

/* Typography & Utilities */
h1, h2, h3, h4 { font-weight: 700; tracking: tight; }
.text-muted { color: var(--text-secondary); }
.font-medium { font-weight: 500; }
.font-semibold { font-weight: 600; }
.flex-between { display: flex; justify-content: space-between; align-items: center; }
.flex-center { display: flex; justify-content: center; align-items: center; }

/* Dashboard Layout */
.dashboard {
  max-width: 1440px;
  margin: 0 auto;
  padding: 2rem;
  display: flex;
  flex-direction: column;
  gap: 2rem;
}

.dashboard-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 1rem;
}

.logo-section {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  font-size: 1.5rem;
  font-weight: 800;
  background: var(--gradient-main);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
}

.header-controls {
  display: flex;
  align-items: center;
  gap: 1rem;
}

/* Glass Card Premium */
.premium-card {
  background: var(--card-bg);
  backdrop-filter: blur(20px);
  -webkit-backdrop-filter: blur(20px);
  border: 1px solid var(--border-color);
  border-radius: 24px;
  box-shadow: var(--card-shadow);
  padding: 1.5rem;
  transition: transform 0.3s ease, box-shadow 0.3s ease;
}

/* Search Bar */
.search-form {
  position: relative;
  width: 100%;
  max-width: 400px;
}

.search-input {
  width: 100%;
  padding: 1rem 1.5rem 1rem 3rem;
  border-radius: 99px;
  border: 1px solid var(--border-color);
  background: var(--bg-secondary);
  color: var(--text-primary);
  font-family: inherit;
  font-size: 0.95rem;
  outline: none;
  transition: all 0.3s ease;
  box-shadow: var(--card-shadow);
}

.search-input:focus {
  border-color: var(--accent);
  box-shadow: 0 0 0 3px var(--accent-light);
}

.search-icon {
  position: absolute;
  left: 1.25rem;
  top: 50%;
  transform: translateY(-50%);
  color: var(--text-secondary);
  font-size: 1.2rem;
}

/* Main Grid */
.dashboard-grid {
  display: grid;
  grid-template-columns: 3fr 1fr;
  gap: 2rem;
  align-items: stretch;
}

.main-column {
  display: flex;
  flex-direction: column;
  gap: 2rem;
}

/* Hero Weather Card */
.hero-weather {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 2.5rem;
  background: var(--gradient-main);
  color: white;
  border-radius: 32px;
  box-shadow: 0 20px 40px -10px rgba(59, 130, 246, 0.5);
  position: relative;
  overflow: hidden;
}

.hero-weather::before {
  content: '';
  position: absolute;
  top: -50%; left: -50%; width: 200%; height: 200%;
  background: radial-gradient(circle, rgba(255,255,255,0.2) 0%, transparent 60%);
  pointer-events: none;
}

.hero-info h1 {
  font-size: 5rem;
  font-weight: 800;
  line-height: 1;
  margin: 1rem 0;
}

.hero-info h2 { font-size: 2rem; font-weight: 600; margin: 0; }
.hero-info p { font-size: 1.1rem; opacity: 0.9; margin: 0; }
.hero-condition { font-size: 1.5rem; font-weight: 500; text-transform: capitalize; margin-top: 1rem;}

.hero-icon {
  width: 200px;
  height: 200px;
  filter: drop-shadow(0 20px 30px rgba(0,0,0,0.2));
  z-index: 2;
}

/* Highlights Grid */
.section-title { font-size: 1.25rem; margin-bottom: 1.25rem; font-weight: 700; color: var(--text-primary); }

.highlights-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 1.25rem;
}

.highlight-card {
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: 1rem;
}

.highlight-header {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  color: var(--text-secondary);
  font-size: 0.95rem;
  font-weight: 600;
}

.highlight-value {
  font-size: 2rem;
  font-weight: 700;
  display: flex;
  align-items: baseline;
  gap: 0.25rem;
}

.highlight-unit { font-size: 1rem; font-weight: 500; color: var(--text-secondary); }

/* Forecast */
.forecast-list {
  display: flex;
  gap: 1.25rem;
  overflow-x: auto;
  padding-bottom: 1rem;
  scrollbar-width: none; /* Firefox */
}
.forecast-list::-webkit-scrollbar { display: none; }

.forecast-item {
  min-width: 120px;
  text-align: center;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.75rem;
  padding: 1.5rem 1rem;
  border-radius: 100px;
}

.forecast-item:hover { background: var(--bg-secondary); border-color: var(--accent); transform: translateY(-3px); }
.forecast-icon { width: 60px; height: 60px; }
.forecast-temp { font-size: 1.25rem; font-weight: 700; }
.forecast-time { font-size: 0.9rem; color: var(--text-secondary); font-weight: 600;}

/* Sidebar / Right Panel */
.right-sidebar {
  display: flex;
  flex-direction: column;
  gap: 2rem;
}

.country-flag {
  width: 100%;
  height: 180px;
  object-fit: cover;
  border-radius: 16px;
  margin-bottom: 1.5rem;
  box-shadow: var(--card-shadow);
}

.country-detail-row {
  display: flex;
  justify-content: space-between;
  padding: 0.75rem 0;
  border-bottom: 1px dashed var(--border-color);
  font-size: 0.95rem;
}
.country-detail-row:last-child { border-bottom: none; }
.country-detail-label { color: var(--text-secondary); font-weight: 500; }
.country-detail-value { font-weight: 600; text-align: right;}

.history-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
}

.history-tag {
  padding: 0.5rem 1rem;
  border-radius: 99px;
  background: var(--bg-secondary);
  border: 1px solid var(--border-color);
  color: var(--text-primary);
  font-size: 0.85rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s;
}

.history-tag:hover {
  background: var(--accent);
  color: #fff;
  border-color: var(--accent);
}

.theme-toggle {
  width: 44px; height: 44px;
  border-radius: 50%;
  border: 1px solid var(--border-color);
  background: var(--bg-secondary);
  color: var(--text-primary);
  display: flex; justify-content: center; align-items: center;
  cursor: pointer;
  font-size: 1.25rem;
  transition: all 0.3s;
}
.theme-toggle:hover { background: var(--accent-light); color: var(--accent); }

/* Responsive */
@media (max-width: 1024px) {
  .dashboard-grid { grid-template-columns: 1fr; }
  .right-sidebar { display: grid; grid-template-columns: 1fr 1fr; gap: 1.5rem; }
}

@media (max-width: 768px) {
  .right-sidebar { grid-template-columns: 1fr; }
  .hero-weather { flex-direction: column-reverse; text-align: center; padding: 2rem 1.5rem; gap: 1rem; }
  .hero-info h1 { font-size: 4rem; }
  .hero-icon { width: 150px; height: 150px; margin-top: -2rem;}
  .dashboard-header { flex-direction: column; gap: 1.5rem; width: 100%; }
  .search-form { max-width: 100%; }
  .header-controls { width: 100%; justify-content: space-between; }
}
  `,

  'src/App.jsx': `
import React, { useState, useEffect } from 'react';
import { FiSun, FiMoon, FiCloudDrizzle } from 'react-icons/fi';
import Home from './pages/Home';

function App() {
  const [theme, setTheme] = useState(localStorage.getItem('theme') || 'dark');

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
  }, [theme]);

  const toggleTheme = () => setTheme(t => t === 'light' ? 'dark' : 'light');

  return (
    <div className="dashboard">
      <header className="dashboard-header">
        <div className="logo-section">
          <FiCloudDrizzle size={32} color="var(--accent)" />
          <span>Atmos<span style={{fontWeight: 300}}>Sphere</span></span>
        </div>
        
        <div className="header-controls" id="header-controls-portal">
            {/* SearchBar gets portaled here or we just place the button here */}
            <button className="theme-toggle" onClick={toggleTheme}>
              {theme === 'light' ? <FiMoon /> : <FiSun />}
            </button>
        </div>
      </header>
      
      <main>
        <Home />
      </main>
    </div>
  );
}

export default App;
  `,

  'src/components/SearchBar.jsx': `
import React, { useState } from 'react';
import { FiSearch } from 'react-icons/fi';

const SearchBar = ({ onSearch }) => {
  const [query, setQuery] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (query.trim()) {
      onSearch(query.trim());
      setQuery('');
    }
  };

  return (
    <form className="search-form" onSubmit={handleSubmit}>
      <FiSearch className="search-icon" />
      <input
        type="text"
        placeholder="Search any city..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        className="search-input"
      />
    </form>
  );
};

export default SearchBar;
  `,

  'src/components/WeatherCard.jsx': `
import React from 'react';
import { motion } from 'framer-motion';

const WeatherCard = ({ weather }) => {
  if (!weather) return null;

  const iconUrl = \`https://openweathermap.org/img/wn/\${weather.weather[0].icon}@4x.png\`;
  const temp = Math.round(weather.main.temp);
  const date = new Date().toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });

  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5 }}
      className="hero-weather"
    >
      <div className="hero-info">
        <h2>{weather.name}, {weather.sys.country}</h2>
        <p>{date}</p>
        <h1>{temp}°<span style={{fontSize: '3rem', opacity: 0.8}}>C</span></h1>
        <div className="hero-condition">{weather.weather[0].description}</div>
      </div>
      <img src={iconUrl} alt={weather.weather[0].description} className="hero-icon" />
    </motion.div>
  );
};

export default WeatherCard;
  `,

  'src/components/WeatherHighlights.jsx': `
import React from 'react';
import { motion } from 'framer-motion';
import { FiWind, FiCloudRain, FiSunrise, FiSunset, FiEye, FiThermometer } from 'react-icons/fi';

const HighlightCard = ({ title, icon, value, unit, delay }) => (
  <motion.div 
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ delay, duration: 0.4 }}
    className="premium-card highlight-card"
  >
    <div className="highlight-header">
      {icon} <span>{title}</span>
    </div>
    <div className="highlight-value">
      {value} <span className="highlight-unit">{unit}</span>
    </div>
  </motion.div>
);

const WeatherHighlights = ({ weather }) => {
  if (!weather) return null;

  const formatTime = (timestamp) => new Date(timestamp * 1000).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

  const highlights = [
    { title: 'Feels Like', icon: <FiThermometer size={18}/>, value: Math.round(weather.main.feels_like), unit: '°C' },
    { title: 'Wind Speed', icon: <FiWind size={18}/>, value: weather.wind.speed, unit: 'm/s' },
    { title: 'Humidity', icon: <FiCloudRain size={18}/>, value: weather.main.humidity, unit: '%' },
    { title: 'Visibility', icon: <FiEye size={18}/>, value: (weather.visibility / 1000).toFixed(1), unit: 'km' },
    { title: 'Sunrise', icon: <FiSunrise size={18}/>, value: formatTime(weather.sys.sunrise), unit: '' },
    { title: 'Sunset', icon: <FiSunset size={18}/>, value: formatTime(weather.sys.sunset), unit: '' },
  ];

  return (
    <div>
      <h3 className="section-title">Today's Highlights</h3>
      <div className="highlights-grid">
        {highlights.map((h, i) => (
          <HighlightCard key={i} {...h} delay={0.1 + i * 0.1} />
        ))}
      </div>
    </div>
  );
};

export default WeatherHighlights;
  `,

  'src/components/ForecastSection.jsx': `
import React from 'react';
import { motion } from 'framer-motion';

const ForecastSection = ({ forecast }) => {
  if (!forecast || !forecast.list) return null;

  // Next 8 items (approx 24 hours of 3-hour intervals)
  const displayData = forecast.list.slice(0, 10);

  return (
    <div style={{marginTop: '1rem'}}>
      <h3 className="section-title">24h Forecast</h3>
      <div className="forecast-list">
        {displayData.map((item, i) => {
          const time = new Date(item.dt * 1000).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
          const iconUrl = \`https://openweathermap.org/img/wn/\${item.weather[0].icon}@2x.png\`;
          
          return (
            <motion.div 
              key={item.dt}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.05, duration: 0.3 }}
              className="premium-card forecast-item"
            >
              <div className="forecast-time">{time}</div>
              <img src={iconUrl} alt={item.weather[0].main} className="forecast-icon" />
              <div className="forecast-temp">{Math.round(item.main.temp)}°</div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
};

export default ForecastSection;
  `,

  'src/components/CountrySidebar.jsx': `
import React from 'react';
import { motion } from 'framer-motion';

const CountrySidebar = ({ country }) => {
  if (!country) return null;

  const currencies = country.currencies ? Object.values(country.currencies).map(c => c.name).join(', ') : 'N/A';
  
  return (
    <motion.aside 
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.5 }}
      className="premium-card"
    >
      <h3 className="section-title">Location Info</h3>
      <img src={country.flags.svg} alt={\`Flag of \${country.name.common}\`} className="country-flag" />
      
      <div className="country-details">
        <div className="country-detail-row">
          <span className="country-detail-label">Official Name</span>
          <span className="country-detail-value">{country.name.official}</span>
        </div>
        <div className="country-detail-row">
          <span className="country-detail-label">Capital</span>
          <span className="country-detail-value">{country.capital?.[0] || 'N/A'}</span>
        </div>
        <div className="country-detail-row">
          <span className="country-detail-label">Region</span>
          <span className="country-detail-value">{country.region}</span>
        </div>
        <div className="country-detail-row">
          <span className="country-detail-label">Population</span>
          <span className="country-detail-value">{country.population.toLocaleString()}</span>
        </div>
        <div className="country-detail-row">
          <span className="country-detail-label">Currency</span>
          <span className="country-detail-value">{currencies}</span>
        </div>
      </div>
    </motion.aside>
  );
};

export default CountrySidebar;
  `,

  'src/components/SearchHistory.jsx': `
import React from 'react';
import { motion } from 'framer-motion';
import { FiClock } from 'react-icons/fi';

const SearchHistory = ({ history, onSelect }) => {
  if (!history || history.length === 0) return null;

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="premium-card"
    >
      <div className="flex-between" style={{marginBottom: '1rem', color: 'var(--text-secondary)'}}>
        <h3 className="section-title" style={{margin:0}}>Recent Searches</h3>
        <FiClock />
      </div>
      <div className="history-tags">
        {history.map((city, i) => (
          <button key={i} onClick={() => onSelect(city)} className="history-tag">
            {city}
          </button>
        ))}
      </div>
    </motion.div>
  );
};

export default SearchHistory;
  `,

  'src/pages/Home.jsx': `
import React, { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { fetchWeatherData, fetchForecastData, fetchCountryData } from '../services/api';
import SearchBar from '../components/SearchBar';
import WeatherCard from '../components/WeatherCard';
import WeatherHighlights from '../components/WeatherHighlights';
import ForecastSection from '../components/ForecastSection';
import CountrySidebar from '../components/CountrySidebar';
import SearchHistory from '../components/SearchHistory';
import LoadingSpinner from '../components/LoadingSpinner';
import ErrorMessage from '../components/ErrorMessage';

const Home = () => {
  const [weatherData, setWeatherData] = useState(null);
  const [forecastData, setForecastData] = useState(null);
  const [countryData, setCountryData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [history, setHistory] = useState(() => {
    const saved = localStorage.getItem('weatherSearchHistory');
    return saved ? JSON.parse(saved) : ['London', 'Tokyo', 'New York'];
  });

  useEffect(() => {
    handleSearch(history[0] || 'London');
    // eslint-disable-next-line
  }, []);

  const addToHistory = (city) => {
    const lowerCity = city.toLowerCase();
    const updatedHistory = [city, ...history.filter(h => h.toLowerCase() !== lowerCity)].slice(0, 5);
    setHistory(updatedHistory);
    localStorage.setItem('weatherSearchHistory', JSON.stringify(updatedHistory));
  };

  const handleSearch = async (city) => {
    if (!city) return;
    setLoading(true); setError('');
    try {
      const weather = await fetchWeatherData(city);
      setWeatherData(weather);
      addToHistory(weather.name);

      const [forecast, country] = await Promise.all([
        fetchForecastData(city),
        fetchCountryData(weather.sys.country)
      ].map(p => p.catch(() => null)));

      setForecastData(forecast);
      setCountryData(country);
    } catch (err) {
      setError(err.message || 'Location not found. Please try another search.');
      setWeatherData(null);
    } finally {
      setLoading(false);
    }
  };

  // Portal the search bar into the header if it exists
  const headerPortalNode = document.getElementById('header-controls-portal');

  return (
    <>
      {headerPortalNode && createPortal(<SearchBar onSearch={handleSearch} />, headerPortalNode)}

      {loading && <LoadingSpinner />}
      <ErrorMessage message={error} />

      {!loading && !error && weatherData && (
        <div className="dashboard-grid">
          <div className="main-column">
            <WeatherCard weather={weatherData} />
            <WeatherHighlights weather={weatherData} />
            {forecastData && <ForecastSection forecast={forecastData} />}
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
  const fullPath = path.join('C:/Users/ASUS/OneDrive/Desktop/Contest', filepath);
  fs.writeFileSync(fullPath, content.trim(), 'utf8');
});

console.log('UI Overhaul Complete!');
