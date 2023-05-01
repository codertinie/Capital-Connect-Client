import React from 'react'
import AdminData from "../../../Admin/AdminData.json";
import StudentGraph from './StudentGraph';

const CountBookings = () => {
    const sevenDaysInMs = 7 * 24 * 60 * 60 * 1000; // milliseconds in 7 days
    const thirtyDaysInMs = 7 * 24 * 60 * 60 * 1000; // milliseconds in 30 days
    const currentDate = new Date().getTime(); // current date in milliseconds
    const currentDayStart = new Date().setHours(0, 0, 0, 0); // start of current day in milliseconds
    const currentDayEnd = new Date().setHours(23, 59, 59, 999); // end of current day in milliseconds

    // filter the bookings to show only those for the current day
    const currentBookings = AdminData.schedules.filter(
      (schedule) =>
        new Date(schedule.date).getTime() >= currentDayStart &&
        new Date(schedule.date).getTime() <= currentDayEnd
    );

     // count the number of upcoming bookings
  const todayCount = currentBookings.reduce((acc) => acc + 1, 0);

  const upcomingBookings = AdminData.schedules.filter(
    (schedule) =>
      new Date(schedule.date).getTime() >= currentDate &&
      new Date(schedule.date).getTime() <= currentDate + sevenDaysInMs
  );

    // count the number of upcoming bookings
    const upcomingCount = upcomingBookings.reduce((acc) => acc + 1, 0);

    const allBookings = AdminData.bookings.filter(
        (booking) =>
          new Date(booking.date).getTime() >= currentDate &&
          new Date(booking.date).getTime() <= currentDate + thirtyDaysInMs
      );

      // count the number of upcoming bookings
      const allCount = allBookings.reduce((acc) => acc + 1, 0);

      const completeBookings = AdminData.bookings.filter(
        (booking) =>
          new Date(booking.date).getTime() <= currentDate &&
          new Date(booking.date).getTime() <= currentDate + thirtyDaysInMs
      );

      // count the number of upcoming bookings
      const completeCount = completeBookings.reduce((acc) => acc + 1, 0);

  return (
    <div>
      <div className="py-4">
          <h1 className=" text-blue-500 text-center text-2xl py-4 font-medium">
            Bookings Assesment
          </h1>
          {/* <h1 className='py-2 mt-4 border-b'>
            All Bookings
          </h1> */}
          <StudentGraph
         todayCount={todayCount}
         upcomingCount={upcomingCount}
         allCount={allCount}
         completedCount={completeCount}
        />
          <div className='bg-white grid grid-cols-4 gap-4 text-white text-xs md:text-sm p-8  '>
            <div className='bg-green-500'>
              <p className='p-2 text-center'>
                Today's Flights
                {todayCount}
              </p>

            </div>
            <div className='bg-yellow-400'>
              <p className='p-2 text-center'>
                This Week
              </p>
              {upcomingCount}
            </div>
            <div className='bg-blue-500'>
              <p className='p-2 text-center'>All Bookings This Month</p>
              {allCount}
            </div>
            <div className='bg-red-500'>
              <p className='p-2 text-center'>Completed Flights This Month</p>
              {completeCount}
            </div>
          </div>
        </div>

    </div>
  )
}

export default CountBookings