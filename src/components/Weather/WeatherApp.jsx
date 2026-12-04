import React, { useState } from "react";
import { WEATHER_API_URL, WEATHER_API_KEY } from "./api";
import CurrentWeather from "./CurrentWeather/CurrentWeather";
import Search from "./Search/Search";
import Forecast from "./Forecast/Forecast";
import StudentNavBar from "../Students/StudentNavBar";
import { StudentSideBar } from "../Students/StudentSideBar";
import "../Dashboard.css";

const WeatherApp = () => {
  const [currentWeather, setCurrentWeather] = useState(null);
  const [forecast, setForecast] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleOnSearchChange = async (searchData) => {
    if (!searchData?.value) return;
    const [lat, lon] = searchData.value.trim().split(/\s+/);
    if (!lat || !lon || !Number.isFinite(Number(lat)) || !Number.isFinite(Number(lon))) {
      setError("Please select a valid city from the search results.");
      return;
    }

    setLoading(true);
    setError("");
    try {
      const query = `lat=${encodeURIComponent(lat)}&lon=${encodeURIComponent(lon)}&appid=${WEATHER_API_KEY}&units=metric`;
      const [weatherResponse, forecastResponse] = await Promise.all([
        fetch(`${WEATHER_API_URL}/weather?${query}`),
        fetch(`${WEATHER_API_URL}/forecast?${query}`),
      ]);
      if (!weatherResponse.ok || !forecastResponse.ok) {
        throw new Error("Weather information is temporarily unavailable. Please try another city.");
      }
      const [weatherData, forecastData] = await Promise.all([weatherResponse.json(), forecastResponse.json()]);
      setCurrentWeather({ city: searchData.label, ...weatherData });
      setForecast({ city: searchData.label, ...forecastData });
    } catch (err) {
      setError(err.message || "Unable to retrieve weather information.");
      setCurrentWeather(null);
      setForecast(null);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50">
      <StudentNavBar />
      <StudentSideBar />
      <main className="cc-list-page md:ml-64">
        <header className="cc-list-page__header">
          <div><p className="cc-dashboard__eyebrow">Student portal / Flight planning</p><h1>Weather outlook</h1><p>Check current conditions and the upcoming forecast for your selected city.</p></div>
        </header>
        <section className="cc-panel cc-weather-page">
          <div className="cc-weather-search">
            <label htmlFor="weather-city">Search a city</label>
            <Search onSearchChange={handleOnSearchChange} />
          </div>
          {loading && <div className="cc-empty">Loading weather information…</div>}
          {error && <div className="cc-alert cc-alert--error" role="alert">{error}</div>}
          {!currentWeather && !loading && !error && <div className="cc-empty">Select a city to view its current weather and forecast.</div>}
          {currentWeather && (
            <div className="cc-weather-results">
              <div><h2 className="cc-panel__title">Current conditions</h2><CurrentWeather data={currentWeather} /></div>
              <div><h2 className="cc-panel__title">5-day forecast</h2>{forecast && <Forecast data={forecast} />}</div>
            </div>
          )}
        </section>
      </main>
    </div>
  );
};
export default WeatherApp;
