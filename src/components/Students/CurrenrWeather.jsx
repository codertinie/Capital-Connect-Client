import React, { useEffect, useState } from 'react';
import axios from 'axios';
import moment from 'moment';

const WEATHER_API_URL = "https://api.openweathermap.org/data/2.5";
const WEATHER_API_KEY = "2797589ab47954a241665f35e3bcecd2";

const CurrentWeather = () => {
  const [weatherData, setWeatherData] = useState(null);
  const [location, setLocation] = useState(null);
  const [forecastData, setForecastData] = useState(null);

  useEffect(() => {
    // Get user's current location
    navigator.geolocation.getCurrentPosition(
      (position) => {
        const { latitude, longitude } = position.coords;
        setLocation({ latitude, longitude });
      },
      (error) => {
        console.log(error);
      }
    );
  }, []);

  useEffect(() => {
    if (location) {
      // Fetch weather data for current location
      const { latitude, longitude } = location;
      const fetchWeather = async () => {
        const response = await axios.get(`${WEATHER_API_URL}/weather?lat=${latitude}&lon=${longitude}&appid=${WEATHER_API_KEY}&units=metric`);
        const weatherData = response.data;
        setWeatherData(weatherData);
      };
      fetchWeather();

      // Fetch forecast data for current location
      const fetchForecast = async () => {
        const response = await axios.get(`${WEATHER_API_URL}/forecast?lat=${latitude}&lon=${longitude}&appid=${WEATHER_API_KEY}&units=metric`);
        const forecastData = response.data.list.filter((data) => data.dt_txt.includes("12:00:00"));
        setForecastData(forecastData);
      };
      fetchForecast();
    }
  }, [location]);
  const formatDate = (unixTime) => {
    const date = new Date(unixTime * 1000);
    return moment(date).format("dddd, MMMM Do YYYY");
  };

  return (

      <div className='flex flex-col space-x-0 md:space-x-4 md:flex-row'>
      {weatherData && (
         <div className='bg-blu'>
          <h1 className='font-bold text-2xl py-4 underline'>Todays Weather</h1>
         <h2 className='text-sm font-semibold'><ion-icon name="location-sharp"></ion-icon>{weatherData.name}</h2>
         <p className='text-sm font-light'><ion-icon name="thermometer-sharp"></ion-icon> {Math.round(weatherData.main.temp - 273.15)} &deg;C</p>
         <p className='text-2xl font-serif'>{weatherData.weather[0].description}</p>
         <p>{formatDate(weatherData.dt)}</p>
       </div>
      )}

      {forecastData && (
        <div>
          <h1 className='font-bold text-2xl py-4 underline'>5-Day Weather Forcast</h1>
          {forecastData.map((data) => (
            <div key={data.dt} className=''>

              <h2 className='text-sm font-semibold'>{new Date(data.dt_txt).toLocaleDateString(undefined, { weekday: 'long' })}</h2>
              <p className='text-sm font-light'><ion-icon name="thermometer-sharp"></ion-icon> {data.main.temp} &deg;C</p>
              <p className='text-2xl font-serif'>{data.weather[0].description}</p>
            </div>
          ))}
        </div>
      )}
    </div>

  );
};

export default CurrentWeather;
