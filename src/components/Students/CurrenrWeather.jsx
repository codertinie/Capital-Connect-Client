import React, { useEffect, useState } from "react";
import axios from "axios";
import moment from "moment";
import TimeKeeper from "./TimeKeeper";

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
  const formatDate = (unixTime) => {
    const date = new Date(unixTime * 1000);
    return moment(date).format("dddd, MMMM Do YYYY");
  };

  return (
    <div className="bg-blue-900 shadow">
      <div className="bg-white border-2 border-blue-900 mb-4 flex justify-between shadow-sm p-4  ">
        <h1 className="text-black text-2xl md:text-4xl font-semibold       ">Check Your Weather</h1>
      </div>
      <div className="pl-0 md:pl-96 px-4  ">
      <div className="text-white mt-0">
      <TimeKeeper />
      </div>
        {weatherData && (
          <div class="inline-block border-2 border-blue-900 bg-slate-800   rounded-lg  text-white   p-4 mx-4 md:mx-0 ">

            <h1 class="font-bold text-2xl underline">Today's Weather</h1>
            <h2 class="text-sm font-semibold">
              <ion-icon name="location-sharp"></ion-icon>
              {weatherData.name}
            </h2>
            {/* <p class="text-sm font-light"><ion-icon name="thermometer-sharp"></ion-icon> {Math.round(weatherData.main.temp = 273.15)} &deg;C</p> */}
            <p className="text-sm font-light">
              <ion-icon name="thermometer-sharp"></ion-icon>{" "}
              {weatherData.main.temp} &deg;C
            </p>
            <p class="text-sm font-light">
              <ion-icon name="pulse-outline"></ion-icon>
              {weatherData.wind.speed}m/s
            </p>
            <p class="text-2xl font-serif">
              {weatherData.weather[0].description}
            </p>
            {/* <p>{formatDate(weatherData.dt)}</p> */}
          </div>
        )}
      </div>

      <div className="p-4 rounded-md mt-4 border-2 border-blue-900 bg-slate-800 mx-4     ">
        {forecastData && (
          <div className=" py-4 flex space-y-4 flex-col text-white">
            <h1 className="font-bold text-2xl  underline">
              5-Day Weather Forcast
            </h1>
            {forecastData.map((data) => (
              <div
                key={data.dt}
                className="flex justify-between p-2   space-x-4 border-2 border-blue-900 rounded-md "
              >
                <h2 className="text-sm  font-semibold">
                  {new Date(data.dt_txt).toLocaleDateString(undefined, {
                    weekday: "long",
                  })}
                </h2>
                <p className="text-sm font-light">
                  <ion-icon name="thermometer-sharp"></ion-icon>{" "}
                  {data.main.temp} &deg;C
                </p>
                <p className="text-2xl font-serif">
                  {data.weather[0].description}
                </p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default CurrentWeather;
