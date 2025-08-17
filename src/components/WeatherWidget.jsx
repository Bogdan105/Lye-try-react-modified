import React, { useState, useEffect } from 'react';
import styles from './Header.module.css';
import axios from 'axios';

const WeatherWidget = () => {
    const [weatherData, setWeatherData] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    const API_KEY = import.meta.env.VITE_OPENWEATHER_API_KEY;
    const lat = 45.02;
    const lon = 38.58;

    useEffect(() => {
        const fetchWeather = async () => {
            try {
                const response = await axios.get(
                    `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=metric&lang=ru`
                );
                setWeatherData(response.data);
                setLoading(false);
            } catch (err) {
                setError(err.response?.data?.message || err.message);
                setLoading(false);
            }
        };
        fetchWeather();
    }, []);

    if (loading) return <div>Загрузка данных о погоде...</div>;
    if (error) return <div>Ошибка: {error}</div>;
    if (!weatherData) return null;

    return (
        <div className={styles.weatherMenu}>
            <div className={styles.weatherStats}>
                <p>Температура: {Math.round(weatherData.main.temp)}°C</p>
                <p>Климат: {weatherData.weather[0].description}</p>
            </div>
            <div className={styles.weatherIMG}>
                <img 
                    src={`https://openweathermap.org/img/wn/${weatherData.weather[0].icon}.png`}
                />
            </div>
        </div>
    );
};

export default WeatherWidget;