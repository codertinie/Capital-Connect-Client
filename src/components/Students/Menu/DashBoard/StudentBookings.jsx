import React, { useState, useEffect } from "react";
import CompletedFlights from "../Booking/CompletedFlights";
import UpcomingBook from "../Booking/UpcomingBook";
import UpcomingFlights from "../Booking/UpcomingFlights";
import moment from 'moment';
import TodayFlights from "../Booking/TodayFlights";

const StudentBookings = () => {
  const [activeTab, setActiveTab] = useState("today");
  // const [time, setTime] = useState(moment().format('hh:mm:ss A'));
  const [date, setDate] = useState(moment().format('dddd, MMMM Do YYYY'));
  const [bookings, setBookings] = useState([])

  // to access the user object in a different component
  const user = JSON.parse(localStorage.getItem("user"));

  const handleTabClick = (tab) => {
    setActiveTab(tab);
  };
  useEffect(() => {
    const interval = setInterval(() => {
      // setTime(moment().format('hh:mm:ss A'));
      setDate(moment().format('dddd, MMMM Do YYYY'));
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  // useEffect(() => {
  //   fetch("https://cc-api-ku90.onrender.com/bookings")
  //   .then((resp) => resp.json())
  //   .then((data) => {
  //     console.log(data)
  //     setBookings(data.filter((booking) => booking.student.id === user.id))
  //   })
  // },[])


  return (
    <div className="mt-4  p-4 bg-white shadow-lg">
      <div className="py-4">
        <h1 className=" text-blue-500 text-center text-2xl font-medium">
          My Bookings
        </h1>
      </div>
      <div className="flex items-center gap-8 tab-indicator border-b border-gray-200">
      <span
          onClick={() => handleTabClick("today")}
          className={`${
            activeTab === "today"
              ? "active border-b-2 border-blue-500"
              : ""
          } cursor-pointer`}
        >
          {/* Today */}
          <div className="text-xs font-extralight ">{date}</div>
        </span>

        <span
          onClick={() => handleTabClick("upcoming")}
          className={`${
            activeTab === "upcoming" ? "active border-b-2 border-blue-500" : ""
          } cursor-pointer`}
        >
          UpComing Flights
        </span>

        <span
          onClick={() => handleTabClick("bookings")}
          className={`${
            activeTab === "bookings" ? "active border-b-2 border-blue-500" : ""
          } cursor-pointer`}
        >
          AllBookings
        </span>

        <span
          onClick={() => handleTabClick("complete")}
          className={`${
            activeTab === "complete"
              ? "active border-b-2 border-blue-500"
              : ""
          } cursor-pointer`}
        >
          Completed
        </span>
      </div>

      {/* Tabs */}

      <div
        className={`tab-content mt-4 ${
          activeTab === "today" ? "" : "hidden"
        }`}
        id="today"
      >
        <TodayFlights date = {date} />
      </div>


      <div
        className={`tab-content mt-4 ${
          activeTab === "upcoming" ? "" : "hidden"
        }`}
        id="upcoming"
      >
        <UpcomingFlights date = {date} />
      </div>

      {/* to display all bookings */}
      <div
        className={`tab-content mt-4 ${
          activeTab === "bookings" ? "" : "hidden"
        }`}
        id="bookings"
      >
        <UpcomingBook bookings={bookings}/> 
      </div>

      <div
        className={`tab-content mt-4 ${
          activeTab === "complete" ? "" : "hidden"
        }`}
        id="complete"
      >
        <CompletedFlights/>
      </div>

    </div>
  );
};

export default StudentBookings;
