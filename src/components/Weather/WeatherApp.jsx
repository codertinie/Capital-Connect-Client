import React from 'react'
// import Search from './components/Search/SearchCity';
// import CurrentWeather from './components/current-weather/current-weather';
import{WEATHER_API_URL, WEATHER_API_KEY} from './api'
import { useState } from 'react';
// import Forecast from './components/forecast/Forecast';
import CurrentWeather from './CurrentWeather/CurrentWeather';
import Search from './Search/Search';
import Forecast from './Forecast/Forecast';

const WeatherApp = () => {
    const [currentWeather, setCurrentWeather] = useState(null)
  const [forecast, setForecast] = useState(null)

  const handleOnSearchChange = (searchData) =>{
    const [lat, lon] = searchData.value.split("");
    const currentWeatherFetch = fetch(`${WEATHER_API_URL}/weather?lat=${lat}&lon=${lon}&appid=${WEATHER_API_KEY}&units=metric`);
    const forecastFetch = fetch(`${WEATHER_API_URL}/forecast?lat=${lat}&lon=${lon}&appid=${WEATHER_API_KEY}&units=metric`);

    Promise.all([currentWeatherFetch, forecastFetch])
    .then(async(response) =>{
      const weatherResponse = await response[0].json();
      const forecastResponse = await response[1].json();
      setCurrentWeather({city:searchData.label, ...weatherResponse});
      setForecast({city:searchData.label, ...forecastResponse});
    })
    .catch((err) => console.log(err));
  }

  console.log(currentWeather)
  console.log(forecast)
  return (
    <div className="container">

    <Search    onSearchChange={handleOnSearchChange} />
    { currentWeather && <CurrentWeather data = {currentWeather} />}
    {forecast && <Forecast  data={forecast} />}
  </div>
    // <div>
    //     <CurrentWeather />
    // </div>
  )
}

export default WeatherApp