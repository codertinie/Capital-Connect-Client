import React, { useEffect, useState } from "react";
import axios from "axios";
import moment from "moment";
import TimeKeeper from "./TimeKeeper";
import Search from "../Weather/Search/Search";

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
  // const formatDate = (unixTime) => {
  //   const date = new Date(unixTime * 1000);
  //   return moment(date).format("dddd, MMMM Do YYYY");
  // };

  return (
    <div className="bg-cl1-image animate-slide-slow bg-cover shadow-2xl  mt-8 lg:mt-0 ">
      <div className="bg border-b  border-blue-900 mb-4 flex justify-between shadow-sm p-4  ">
        <h1 className="text-black text-2xl md:text-4xl font-semibold       ">
          Check Your Weather
        </h1>
        {/* <Search/> */}
      </div>

      <div className="p-4 rounded-md mt-4 space-x-4  mx-4      ">
        {/* <h1 className="font-bold text-2xl  border-b border-blue-900">
              5-Days
            </h1> */}

        <div className="col-span-3  ">
          {/* <div className="text-white mt-0">

</div> */}
          {weatherData && (
            <div class="border-2 border-blue-900 bg-transparent shadow-2xl  p-4  rounded-lg  text-blue-900      ">
              <div className="border-2 border-white p-2 mb-2 flex flex-col ">
                <h2 class="text-sm text-center md:text-2xl font-semibold">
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
                <img
                  alt="weather"
                  className="weather-icon p-2 mx-4 text-white h-full w-full"
                  src={`icons/${weatherData.weather[0].icon}.png`}
                />
              </div>
            </div>
          )}
        </div>
        {forecastData && (
          <div className=" py-4 text-blue-900  grid grid-cols-1 lg:grid-cols-3 gap-2   font-extralight">
            {forecastData.map((data) => (
              <div
                key={data.dt}
                className=" p-8  shadow-2xl border  border-blue-900 rounded-md "
              >
                <h2 className="text-sm  font-semibold border-b border-blue-900">
                  {new Date(data.dt_txt).toLocaleDateString(undefined, {
                    weekday: "short",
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
                <p className="text-2xl font-serif">
                  <img
                    alt="weather"
                    className="weather-icon h-12 w-full"
                    src={`icons/${data.weather[0].icon}.png`}
                  />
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
