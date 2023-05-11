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




  useEffect(() => {
    fetch(`https://cc-api-ku90.onrender.com/bookings?student_id=${user.id}`)
      .then((response) => response.json())
      .then((data) => setBookings(data))
      .catch((error) => console.error(error));
  }, [user.id]);

    // function to filter bookings by month and year
    const getBookingsForCurrentMonth = (studentId) => {
      const currentDate = new Date();
      const currentMonth = currentDate.getMonth() + 1;
      const currentYear = currentDate.getFullYear();
      return bookings.filter((booking) => {
        const bookingDate = new Date(booking.date);
        return (
          bookingDate.getMonth() + 1 === currentMonth &&
          bookingDate.getFullYear() === currentYear &&
          booking.student.id === studentId
        );
      });
    };

    const currentMonthBookings = getBookingsForCurrentMonth(user.id);
    // console.log(currentMonthBookings);

    // FLight-Schedules
    useEffect(() => {
      fetch(`https://cc-api-ku90.onrender.com/flights_schedules?student_id=${user.id}`)
        .then((response) => response.json())
        .then((data) => setSchedules(data))
        .catch((error) => console.error(error));
    }, [user.id]);

    // Today-Flights
    const getTodaySchedules = () => {
      const todayDate = moment().format('YYYY-MM-DD');
      return schedules.filter((schedule) => moment(schedule.departure_date).isSame(todayDate, 'day'));
    };

    // Weekly-Flights
    const getCurrentWeekSchedules = () => {
      const startOfWeek = moment().startOf('week').format('YYYY-MM-DD');
      const endOfWeek = moment().endOf('week').format('YYYY-MM-DD');
      return schedules.filter((schedule) => moment(schedule.departure_date).isBetween(startOfWeek, endOfWeek, 'day', '[]'));
    };

    // Completed-Monthly
    const getCompletedSchedules = () => {
      const currentDate = new Date();
      const currentMonth = currentDate.getMonth() + 1;
      const currentYear = currentDate.getFullYear();
      return schedules.filter((schedule) => {
        const scheduleDate = new Date(schedule.date);
        return (
          scheduleDate.getMonth() + 1 === currentMonth &&
          scheduleDate.getFullYear() === currentYear &&
          scheduleDate < currentDate
        );
      });
    };










  return (
    <div className="mt-4  p-4 bg-white shadow-lg">
      <div className="py-4">
        <h1 className=" text-blue-500 text-center text-2xl font-medium">
          My Bookings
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
        today = {getTodaySchedules()}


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
         weekly= {getCurrentWeekSchedules()}

         />
      </div>

      {/* to display all bookings */}
      <div
        className={`tab-content mt-4 ${
          activeTab === "bookings" ? "" : "hidden"
        }`}
        id="bookings"
      >
        <UpcomingBook currentMonthBookings={currentMonthBookings}/>
      </div>

      <div
        className={`tab-content mt-4 ${
          activeTab === "complete" ? "" : "hidden"
        }`}
        id="complete"
      >
        <CompletedFlights
        completed = {getCompletedSchedules()}
        />
      </div>

    </div>
  );
};

export default StudentBookings;
