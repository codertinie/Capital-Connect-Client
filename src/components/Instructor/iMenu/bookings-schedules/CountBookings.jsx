import React, { useState, useEffect } from "react";
import { authenticatedFetch } from "../../../../api";
import StudentGraph from "./StudentGraph";
import moment from "moment";


// In this code, i have re-used studentGraph
const CountBookings = () => {
  const [bookings, setBookings] = useState([]);
  const [schedules, setSchedules] = useState([]);

  // to access the user object in a different component
  const user = JSON.parse(localStorage.getItem("user"));

  // Flight Schedules
  useEffect(() => {
    authenticatedFetch(
      `/flights_schedules?instructor_id=${user.id}`
    )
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
  const todayCount = today.reduce((acc) => acc + 1, 0);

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
  const weekly = getSchedulesForCurrentWeek(user.id);
  const weeklyCount = weekly.reduce((acc) => acc + 1, 0);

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
  const completed = getSchedulesCompleteMonthly(user.id);
  const completedCount = completed.reduce((acc) => acc + 1, 0);

  //  Monthly-bookings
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

  // monthly count
  const allCount = currentMonthBookings.length;

  return (
    <div>
      <div className="py-4 w-full">
        <h1 className=" text-blue-500 text-center text-2xl py-4 mb-8 font-medium">
          Bookings Assesment
        </h1>

        <div className="bg-white grid grid-cols-2 md:mb-8 md:grid-cols-3 gap-4 text-white text-xs md:text-sm p-4">
          <h1 className="border-b col-span-2 md:col-span-4 text-blue-500 font-bold">
            All Bookings
          </h1>
          <div className="bg-green-500 col-span-2 md:col-span-1">
            <p className="p-2 text-center">
              Today's Flights
              <span className="block"> {todayCount}</span>
            </p>
          </div>
          <div className="bg-yellow-400">
            <p className="p-2 text-center">
              This Week
              <span className="block">{weeklyCount}</span>
            </p>
          </div>
          {/* <div className="bg-blue-500">
            <p className="p-2 text-center">
              Bookings This Month
              <span className="block">{allCount}</span>
            </p>
          </div> */}
          <div className="bg-red-500">
            <p className="p-2 text-center">
              All Completed
              <span className="block"> {completedCount}</span>
            </p>
          </div>
        </div>
      </div>
      <StudentGraph
        todayCount={todayCount}
        upcomingCount={weeklyCount}
        allCount={allCount}
        completedCount={completedCount}
      />
    </div>
  );
};

export default CountBookings;
