import React, { useState } from "react";
import "./App.css";

function App() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);

  const API_KEY = "6bff25a0d14974b9ffac58a2e8909bc1";

  const getWeather = async () => {
    if (!city) return;

    const response = await fetch(
      `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`
    );

    const data = await response.json();
    setWeather(data);
  };

  return (
    <div className="container">
      <div className="weather-box">
        <h1 className="title">🌤 Weather App</h1>

        <div className="search">
          <input
            type="text"
            placeholder="Enter city..."
            
            value={city}
            onChange={(e) => setCity(e.target.value)}
          />
          <button onClick={getWeather}>Search</button>
        </div>

        {weather && weather.main && (
          <div className="card">
            <h2>{weather.name}</h2>
            <h1 className="temp">{weather.main.temp}°C</h1>
            <p>{weather.weather[0].main}</p>

            <div className="details">
              <div>💧 Humidity: {weather.main.humidity}%</div>
              <div>🌬 Wind: {weather.wind.speed} km/h</div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;