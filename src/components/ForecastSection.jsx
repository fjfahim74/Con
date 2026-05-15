import React from 'react';
import { motion } from 'framer-motion';

const ForecastSection = ({ forecast }) => {
    if (!forecast || !forecast.list) return null;

    // Next 8 items (approx 24 hours of 3-hour intervals)
    const displayData = forecast.list.slice(0, 10);

    return (
        <div style={{ marginTop: '1rem' }}>
            <h3 className="section-title">24h Forecast</h3>
            <div className="forecast-list">
                {displayData.map((item, i) => {
                    const time = new Date(item.dt * 1000).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
                    const iconUrl = `https://openweathermap.org/img/wn/${item.weather[0].icon}@2x.png`;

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