import React, {useState, useEffect} from 'react'
import AdminData from "../../../Admin/AdminData.json";
import StudentGraph from './StudentGraph';

const CountBookings = () => {
  const [bookings, setBookings] = useState([])

    const sevenDaysInMs = 7 * 24 * 60 * 60 * 1000; // milliseconds in 7 days
    const thirtyDaysInMs = 7 * 24 * 60 * 60 * 1000; // milliseconds in 30 days
    const currentDate = new Date().getTime(); // current date in milliseconds
    const currentDayStart = new Date().setHours(0, 0, 0, 0); // start of current day in milliseconds
    const currentDayEnd = new Date().setHours(23, 59, 59, 999); // end of current day in milliseconds

     // to access the user object in a different component
   const user = JSON.parse(localStorage.getItem("user"));

    // filter the bookings to show only those for the current day
    const currentBookings = AdminData.schedules.filter(
      (schedule) =>
        new Date(schedule.date).getTime() >= currentDayStart &&
        new Date(schedule.date).getTime() <= currentDayEnd
    );
     // count the number of daily bookings
  const todayCount = currentBookings.reduce((acc) => acc + 1, 0);


  const upcomingBookings = AdminData.schedules.filter(
    (schedule) =>
      new Date(schedule.date).getTime() >= currentDate &&
      new Date(schedule.date).getTime() <= currentDate + sevenDaysInMs
  );
    // count the number of weekly bookings
    const upcomingCount = upcomingBookings.reduce((acc) => acc + 1, 0);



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
    const allCount = currentMonthBookings.length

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
          <h1 className=" text-blue-500 text-center text-2xl py-4 mb-8 font-medium">
            Bookings Assesment
          </h1>

          <div className='bg-white grid grid-cols-2 md:mb-8 md:grid-cols-4 gap-4 text-white text-xs md:text-sm p-8  '>
          <h1 className='border-b col-span-2 md:col-span-4 text-blue-500 font-bold'>
            All Bookings
          </h1>
            <div className='bg-green-500'>
              <p className='p-2 text-center'>
                Today's Flights
                <span className='block'> {todayCount}</span>

              </p>

            </div>
            <div className='bg-yellow-400'>
              <p className='p-2 text-center'>
                This Week
                <span className='block'>{upcomingCount}</span>
              </p>

            </div>
            <div className='bg-blue-500'>
              <p className='p-2 text-center'>Bookings This Month
              <span className='block'>{allCount}</span>

              </p>


            </div>
            <div className='bg-red-500'>
              <p className='p-2 text-center'>All Completed
              <span className='block'> {completeCount}</span>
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
  )
}

export default CountBookings