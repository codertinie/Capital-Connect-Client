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
  const getWeatherIconName = (description) => {
    const weatherIcons = {
      "clear sky": "cloudy-sharp",
      "few clouds": "partly-sunny-outline",
      "scattered clouds": "cloud-outline",
      "broken clouds": "cloudy-night-sharp",
      "light rain": "rainy-sharp",
      rain: "rainy-sharp",
      thunderstorm: "thunderstorm-outline",
      snow: "snow-outline",
      mist: "partly-sunny-outline",
    };
    return weatherIcons[description.toLowerCase()] || "Loading...";
  };
  const icons = {
    "clear sky": "ion-ios-sunny",
    "few clouds": "ion-ios-partlysunny",
    "scattered clouds": "ion-ios-cloudy",
    "broken clouds": "cloudy-night-sharp",
    "shower rain": "ion-ios-rainy",
    "rain": "ion-ios-rainy",
    "thunderstorm": "ion-ios-thunderstorm",
    "snow": "ion-ios-snowy",
    "mist": "ion-ios-cloudy"
  };

  return (
    <div className="bg-blue-900 shadow ">
      <div className="bg-white border-2 border-blue-900 mb-4 flex justify-between shadow-sm p-4  ">
        <h1 className="text-black text-2xl md:text-4xl font-semibold       ">
          Check Your Weather
        </h1>
      </div>
      <div className="pl-0 xl:pl-96  px-4  ">
        {/* <div className="text-white mt-0">

      </div> */}
        {weatherData && (
          <div class="inline-block border-2 border-blue-900 bg-slate-800   rounded-lg  text-white   p-4 mx-4 md:mx-0 ">
            <div className="border-2 border-white p-2 mb-2 ">
              <h2 class="text-sm md:text-2xl font-semibold">
                <ion-icon name="location-sharp"></ion-icon>
                {weatherData.name}
              </h2>
              <TimeKeeper />
            </div>
            <div className="flex">
              <div>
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
              </div>
              <div className="w-1/2 h-20 pr-8">
                <p className="text-8xl font-light ">
                  <ion-icon
                    name={getWeatherIconName(
                      weatherData.weather[0].description
                    )}
                  ></ion-icon>
                </p>
              </div>
            </div>
          </div>
        )}
      </div>

      <div className="p-4 rounded-md mt-4 border-2 border-blue-900 bg-slate-800 mx-4     ">
      <h1 className="font-bold text-2xl  underline">
              5-Days
            </h1>
        {forecastData && (
          <div className=" py-4 grid grid-cols-1 md:grid-cols-2  text-white">

            {forecastData.map((data) => (
              <div
                key={data.dt}
                className=" p-2   space-x-4 border-2 border-blue-900 rounded-md "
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
                {/* <p className="text-4xl font-light ">
                  <ion-icon
                    name={getWeatherIconName(
                      weatherData.weather[0].description
                    )}
                  ></ion-icon>
                </p> */}
                <p className='text-2xl font-serif'>
                <ion-icon name={icons[data.weather[0].description]}></ion-icon>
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
