import React, { useState, useEffect } from "react";
import { authenticatedFetch } from "../../../../api";
import CompletedFlights from "../bookings-schedules/CompletedFlights";
import MonthlyBook from "../bookings-schedules/MonthlyBook";
import UpcomingFlights from "../bookings-schedules/UpcomingFlights";
import moment from 'moment';
import TodayFlights from "../bookings-schedules/TodayFlights";

const SchedulesControl = () => {
  const [activeTab, setActiveTab] = useState("today");
  // const [time, setTime] = useState(moment().format('hh:mm:ss A'));
  const [date, setDate] = useState(moment().format('dddd, MMMM Do YYYY'));
  const [bookings, setBookings] = useState([])
  const [schedules, setSchedules] = useState([])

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



// Bookings
  useEffect(() => {
    authenticatedFetch(`/bookings?instructor_id=${user.id}`)
      .then((response) => response.json())
      .then((data) => setBookings(data))
      .catch((error) => console.error(error));
  }, [user.id]);

    // function to filter bookings by month and year
    const getBookingsForCurrentMonth = (instructorId) => {
      const currentDate = new Date();
      const currentMonth = currentDate.getMonth() + 1;
      const currentYear = currentDate.getFullYear();
      return bookings.filter((booking) => {
        const bookingDate = new Date(booking.date);
        return (
          bookingDate.getMonth() + 1 === currentMonth &&
          bookingDate.getFullYear() === currentYear &&
          booking.instructor.id === instructorId
        );
      });
    };

    const currentMonthBookings = getBookingsForCurrentMonth(user.id);
    // console.log(currentMonthBookings);

   // Flight Schedules
useEffect(() => {
  authenticatedFetch(`/flights_schedules?instructor_id=${user.id}`)
    .then((response) => response.json())
    .then((data) => setSchedules(data))
    .catch((error) => console.error(error));
}, [user.id]);

// Filter schedules for today's date
const getSchedulesForToday = (instructorId) => {
  const currentDate = new Date();
  return schedules.filter((schedule) => {
    const scheduleDate = new Date(schedule.date);
    return (
      scheduleDate.getDate() === currentDate.getDate() &&
      scheduleDate.getMonth() === currentDate.getMonth() &&
      scheduleDate.getFullYear() === currentDate.getFullYear() &&
      schedule.instructor.id === instructorId
    );
  });
};
const today = getSchedulesForToday(user.id);

// Filter schedules for the current week
const getSchedulesForCurrentWeek = (instructorId) => {
  const currentDate = new Date();
  const currentWeekStart = new Date(
    currentDate.getFullYear(),
    currentDate.getMonth(),
    currentDate.getDate() - currentDate.getDay()
  );
  const currentWeekEnd = new Date(
    currentDate.getFullYear(),
    currentDate.getMonth(),
    currentDate.getDate() + (6 - currentDate.getDay())
  );
  return schedules.filter((schedule) => {
    const scheduleDate = new Date(schedule.date);
    return (
      scheduleDate >= currentWeekStart &&
      scheduleDate <= currentWeekEnd &&
      schedule.instructor.id === instructorId
    );
  });
};
const weekly = getSchedulesForCurrentWeek(user.id)

// Filter schedules complete for the current month
const getSchedulesCompleteMonthly = (instructorId) => {
  const currentDate = new Date();
  const currentMonth = currentDate.getMonth() + 1;
  const currentYear = currentDate.getFullYear();
  const currentDay = currentDate.getDate();
  return schedules.filter((schedule) => {
    const scheduleDate = new Date(schedule.date);
    return (
      scheduleDate.getMonth() + 1 === currentMonth &&
      scheduleDate.getFullYear() === currentYear &&
      scheduleDate.getDate() < currentDay &&
      schedule.instructor.id === instructorId
    );
  });
};
const completed =  getSchedulesCompleteMonthly(user.id)

// subtract hrs
const subtractHours = (timeString, hours) => {
  const date = new Date(timeString);
  date.setHours(date.getHours() - hours);
  return date.toLocaleTimeString(undefined, {
    hour: "numeric",
    minute: "numeric",
  });
};

  return (
    <div className="mt-4  p-4 bg-white shadow-lg">
      <div className="py-4">
        <h1 className=" text-blue-500 text-center text-2xl font-medium">
          My Flights
        </h1>
      </div>
      <div className="flex items-center gap-4 md:gap-8 tab-indicator border-b overflo  border-gray-200">
      <span
          onClick={() => handleTabClick("today")}
          className={`${
            activeTab === "today"
              ? "active border-b-2 border-t-2 border-blue-500"
              : ""
          } cursor-pointer`}
        >
          {/* Today */}
          <div className="text-sm py-1 font-extralight ">{date}</div>
        </span>

        <span
          onClick={() => handleTabClick("upcoming")}
          className={`${
            activeTab === "upcoming" ? "active border-b-2 border-t-2  border-blue-500" : ""
          } cursor-pointer`}
        >
          Weekly
        </span>

        <span
          onClick={() => handleTabClick("bookings")}
          className={`${
            activeTab === "bookings" ? "active border-b-2 border-t-2 border-blue-500" : ""
          } cursor-pointer`}
        >
          Monthly
        </span>

        <span
          onClick={() => handleTabClick("complete")}
          className={`${
            activeTab === "complete"
              ? "active border-b-2 border-t-2 border-blue-500"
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
        <TodayFlights
        date = {date}
        today={today}
        subtractHours = {subtractHours}



         />
      </div>


      <div
        className={`tab-content mt-4 ${
          activeTab === "upcoming" ? "" : "hidden"
        }`}
        id="upcoming"
      >
        <UpcomingFlights
         date = {date}
         weekly={weekly}
         subtractHours={subtractHours}


         />
      </div>

      {/* to display all bookings */}
      <div
        className={`tab-content mt-4 ${
          activeTab === "bookings" ? "" : "hidden"
        }`}
        id="bookings"
      >
        <MonthlyBook currentMonthBookings={currentMonthBookings}/>
      </div>

      <div
        className={`tab-content mt-4 ${
          activeTab === "complete" ? "" : "hidden"
        }`}
        id="complete"
      >
        <CompletedFlights
        completed={completed}
        subtractHours={subtractHours}

        />
      </div>

    </div>
  );
};

export default SchedulesControl;
