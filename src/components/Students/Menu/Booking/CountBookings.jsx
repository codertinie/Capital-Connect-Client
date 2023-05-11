import React, { useState, useEffect } from "react";
import StudentGraph from "./StudentGraph";
import moment from "moment";

const CountBookings = () => {
  const [bookings, setBookings] = useState([]);
  const [schedules, setSchedules] = useState([]);

  // to access the user object in a different component
  const user = JSON.parse(localStorage.getItem("user"));

  // FLight-Schedules
  useEffect(() => {
    fetch(
      `https://cc-api-ku90.onrender.com/flights_schedules?student_id=${user.id}`
    )
      .then((response) => response.json())
      .then((data) => setSchedules(data))
      .catch((error) => console.error(error));
  }, [user.id]);

  // filter daily flights
  const getTodaySchedules = () => {
    const todayDate = moment().format("YYYY-MM-DD");
    return schedules.filter((schedule) =>
      moment(schedule.departure_date).isSame(todayDate, "day")
    );
  };
  // count the number of daily flights
  const todayCount = getTodaySchedules().reduce((acc) => acc + 1, 0);

  // Weekly-Flights
  const getCurrentWeekSchedules = () => {
    const startOfWeek = moment().startOf("week").format("YYYY-MM-DD");
    const endOfWeek = moment().endOf("week").format("YYYY-MM-DD");
    return schedules.filter((schedule) =>
      moment(schedule.departure_date).isBetween(
        startOfWeek,
        endOfWeek,
        "day",
        "[]"
      )
    );
  };
  // count the number of weekly flights
  const upcomingCount = getCurrentWeekSchedules().reduce((acc) => acc + 1, 0);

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
  // count the number of comleted flights
  const completeCount = getCompletedSchedules().reduce((acc) => acc + 1, 0);

  //  Monthly-bookings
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

  // monthly count
  const allCount = currentMonthBookings.length;

  return (
    <div>
      <div className="py-4">
        <h1 className=" text-blue-500 text-center text-2xl py-4 mb-8 font-medium">
          Bookings Assesment
        </h1>

        <div className="bg-white grid grid-cols-2 md:mb-8 md:grid-cols-4 gap-4 text-white text-xs md:text-sm p-8  ">
          <h1 className="border-b col-span-2 md:col-span-4 text-blue-500 font-bold">
            All Bookings
          </h1>
          <div className="bg-green-500">
            <p className="p-2 text-center">
              Today's Flights
              <span className="block"> {todayCount}</span>
            </p>
          </div>
          <div className="bg-yellow-400">
            <p className="p-2 text-center">
              This Week
              <span className="block">{upcomingCount}</span>
            </p>
          </div>
          <div className="bg-blue-500">
            <p className="p-2 text-center">
              Bookings This Month
              <span className="block">{allCount}</span>
            </p>
          </div>
          <div className="bg-red-500">
            <p className="p-2 text-center">
              All Completed
              <span className="block"> {completeCount}</span>
            </p>
          </div>
        </div>
      </div>
      <StudentGraph
        todayCount={todayCount}
        upcomingCount={upcomingCount}
        allCount={allCount}
        completedCount={completeCount}
      />
    </div>
  );
};

export default CountBookings;
