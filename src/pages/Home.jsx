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

            {loading && <div style={{ position: 'absolute', zIndex: 50, top: '50%', left: '50%' }}><LoadingSpinner /></div>}
            <ErrorMessage message={error} />

            {!loading && !error && weatherData && (
                <div className="fade-in relative-z" style={{ paddingBottom: '2rem' }}>
                    <div className="dashboard-grid">
                        <div className="main-column">
                            <WeatherCard weather={weatherData} />
                            <WeatherHighlights weather={weatherData} />
                            <AdvancedMetrics weather={weatherData} />
                        </div>

                        <div className="right-sidebar">
                            <SearchHistory history={history} onSelect={handleSearch} />
                            {countryData && <CountrySidebar country={countryData} />}
                        </div>
                    </div>

                    <div className="full-width-sections" style={{ marginTop: '2rem' }}>
                        {forecastData && (
                            <>
                                <ForecastSection forecast={forecastData} />
                                <AdvancedForecastChart forecast={forecastData} />
                            </>
                        )}
                        <div style={{ marginTop: '2rem' }}>
                            <WeatherMap coord={weatherData.coord} city={weatherData.name} />
                        </div>
                    </div>
                </div>
            )}
        </>
    );
};
export default Home;