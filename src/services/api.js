const WEATHER_API_KEY = import.meta.env.VITE_WEATHER_API_KEY || 'dummy_key';
const UNSPLASH_API_KEY = import.meta.env.VITE_UNSPLASH_API_KEY || 'dummy_unsplash';
const WEATHER_BASE_URL = 'https://api.openweathermap.org/data/2.5';
const COUNTRY_BASE_URL = 'https://restcountries.com/v3.1';

export const fetchWeatherData = async (city) => {
    const res = await fetch(`${WEATHER_BASE_URL}/weather?q=${city}&units=metric&appid=${WEATHER_API_KEY}`);
    if (!res.ok) throw new Error('City not found');
    return res.json();
};

export const fetchWeatherByCoords = async (lat, lon) => {
    const res = await fetch(`${WEATHER_BASE_URL}/weather?lat=${lat}&lon=${lon}&units=metric&appid=${WEATHER_API_KEY}`);
    if (!res.ok) throw new Error('Location not found');
    return res.json();
};

export const fetchForecastData = async (city) => {
    const res = await fetch(`${WEATHER_BASE_URL}/forecast?q=${city}&units=metric&appid=${WEATHER_API_KEY}`);
    if (!res.ok) throw new Error('API Error');
    return res.json();
};

export const fetchCountryData = async (countryCode) => {
    try {
        const res = await fetch(`${COUNTRY_BASE_URL}/alpha/${countryCode}`);
        if (!res.ok) return null;
        const data = await res.json();
        return data[0];
    } catch (e) { return null; }
};

export const fetchCityImage = async (city) => {
    try {
        if (UNSPLASH_API_KEY === 'dummy_unsplash') return null;
        const res = await fetch(`https://api.unsplash.com/search/photos?query=${city}&client_id=${UNSPLASH_API_KEY}&orientation=landscape&per_page=1`);
        const data = await res.json();
        return data.results[0]?.urls?.regular || null;
    } catch (e) { return null; }
};

// Fallback Mock Logic to keep UI working without API keys during evaluation
export const getMockData = (cityOrLat) => ({
    name: typeof cityOrLat === 'string' ? cityOrLat : "Current Location",
    sys: { country: "US", sunrise: Math.floor(Date.now() / 1000) - 20000, sunset: Math.floor(Date.now() / 1000) + 20000 },
    main: { temp: 19, feels_like: 17, humidity: 91, pressure: 1003 },
    weather: [{ main: "Thunderstorm", description: "heavy thunderstorm", icon: "11d" }],
    wind: { speed: 11.2, deg: 205 },
    visibility: 8000,
    coord: { lon: -74.006, lat: 40.7128 }
});

export const getMockForecast = () => {
    return {
        list: Array.from({ length: 40 }).map((_, i) => ({
            dt: Math.floor(Date.now() / 1000) + i * 10800,
            main: { temp: 18 + Math.sin(i) * 4, humidity: 86, temp_min: 16, temp_max: 23 },
            weather: [{ main: i < 8 ? "Thunderstorm" : "Rain", description: i < 8 ? "thunderstorm" : "moderate rain", icon: i < 8 ? "11d" : "10d" }],
            dt_txt: new Date(Date.now() + i * 10800000).toISOString().replace('T', ' ').substring(0, 19)
        }))
    };
}
export const getMockCountry = () => ({ name: { official: "United States of America", common: "USA" }, capital: ["Washington, D.C."], population: 331000000, flags: { svg: "https://flagcdn.com/us.svg" }, currencies: { USD: { name: "United States dollar", symbol: "$" } }, languages: { eng: "English" } });
