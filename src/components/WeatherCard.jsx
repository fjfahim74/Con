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
    const iconUrl = `https://openweathermap.org/img/wn/${weather.weather[0].icon}@4x.png`;
    const mainCondition = weather.weather[0].main;
    const mood = getMood(mainCondition, temp);

    const isDay = weather.dt > weather.sys.sunrise && weather.dt < weather.sys.sunset;

    let bgClass = 'bg-card-clouds-day';
    let animations = null;

    if (mainCondition === 'Rain' || mainCondition === 'Drizzle') {
        bgClass = isDay ? 'bg-card-rain-day' : 'bg-card-rain-night';
        animations = (
            <div className="card-particles">
                {Array.from({ length: 40 }).map((_, i) => (
                    <div key={i} className="card-drop" style={{ left: `${Math.random() * 100}%`, animationDuration: `${0.4 + Math.random() * 0.5}s`, animationDelay: `${Math.random() * 2}s` }}></div>
                ))}
            </div>
        );
    } else if (mainCondition === 'Snow') {
        bgClass = isDay ? 'bg-card-snow-day' : 'bg-card-snow-night';
        animations = (
            <div className="card-particles">
                {Array.from({ length: 50 }).map((_, i) => (
                    <div key={i} className="card-flake" style={{ left: `${Math.random() * 100}%`, animationDuration: `${2 + Math.random() * 3}s`, animationDelay: `${Math.random() * 4}s`, width: `${4 + Math.random() * 6}px`, height: `${4 + Math.random() * 6}px` }}></div>
                ))}
            </div>
        );
    } else if (mainCondition === 'Thunderstorm') {
        bgClass = 'bg-card-storm';
        animations = (
            <div className="card-particles">
                <div className="card-lightning"></div>
                {Array.from({ length: 50 }).map((_, i) => (
                    <div key={i} className="card-drop" style={{ left: `${Math.random() * 100}%`, animationDuration: `${0.3 + Math.random() * 0.4}s`, animationDelay: `${Math.random()}s` }}></div>
                ))}
            </div>
        );
    } else if (mainCondition === 'Clear') {
        bgClass = isDay ? 'bg-card-clear-day' : 'bg-card-clear-night';
        animations = isDay ? (
            <div className="card-particles"><div className="card-sunray"></div></div>
        ) : null;
    } else {
        bgClass = isDay ? 'bg-card-clouds-day' : 'bg-card-clouds-night';
    }

    return (
        <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className={`hero-weather premium-card glass-panel ${bgClass}`}>
            {animations}
            <div className="hero-info" style={{ zIndex: 10 }}>
                <h2>{weather.name}, {weather.sys.country}</h2>
                <p className="mood-badge">{mood}</p>
                <h1>{temp}°<span style={{ fontSize: '3rem', opacity: 0.8 }}>C</span></h1>
                <div className="hero-condition">{weather.weather[0].description}</div>
            </div>
            <img src={iconUrl} alt="Weather icon" className="hero-icon" />
        </motion.div>
    );
};
export default WeatherCard;