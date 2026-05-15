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