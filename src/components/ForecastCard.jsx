import React from 'react';

const ForecastCard = ({ data }) => {
    const date = new Date(data.dt * 1000);
    const dayName = date.toLocaleDateString(undefined, { weekday: 'short' });
    const time = date.toLocaleTimeString(undefined, { hour: '2-digit', minute: '2-digit' });
    const iconUrl = `https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`;
    const temp = Math.round(data.main.temp);

    return (
        <div className="glass-card forecast-card">
            <p className="forecast-day">{dayName}</p>
            <p className="forecast-time">{time}</p>
            <img src={iconUrl} alt={data.weather[0].description} className="forecast-icon" />
            <p className="forecast-temp">{temp}°C</p>
            <p className="forecast-desc">{data.weather[0].main}</p>
        </div>
    );
};

export default ForecastCard;
