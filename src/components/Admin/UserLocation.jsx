import React, { useEffect, useState } from "react";
import axios from "axios";
import moment from "moment";
// import TimeKeeper from "./TimeKeeper";
import Search from "../Weather/Search/Search";
import TimeKeeper from "../Students/TimeKeeper";

const WEATHER_API_URL = "https://api.openweathermap.org/data/2.5";
const WEATHER_API_KEY = "2797589ab47954a241665f35e3bcecd2";

const UserLocation = () => {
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
          const response = await axios.get(
            `${WEATHER_API_URL}/weather?lat=${latitude}&lon=${longitude}&appid=${WEATHER_API_KEY}&units=metric`
          );
          const weatherData = response.data;
          setWeatherData(weatherData);
        };
        fetchWeather();

        // Fetch forecast data for current location
        const fetchForecast = async () => {
          const response = await axios.get(
            `${WEATHER_API_URL}/forecast?lat=${latitude}&lon=${longitude}&appid=${WEATHER_API_KEY}&units=metric`
          );
          const forecastData = response.data.list.filter((data) =>
            data.dt_txt.includes("12:00:00")
          );
          setForecastData(forecastData);
        };
        fetchForecast();
      }
    }, [location]);
  return (
    <div>
         {weatherData && (


            <div className="border-2 border-white p-2 mb-2 flex flex-col ">
              <h2 class="text-sm text-center md:text-2xl font-semibold">
                <ion-icon name="location-sharp"></ion-icon>
                {weatherData.name}
              </h2>
              <TimeKeeper  />
            </div>

        )}
    </div>
  )
}

export default UserLocation