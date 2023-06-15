import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { Link } from "react-router-dom";
import AdminData from "../../AdminData.json";
import Navbar from "../../Navbar";

const StudentCard = () => {
  const [student, setStudent] = useState([])
  const { id } = useParams();

  console.log("Component rendered"); // new console.log statement

  console.log(id)

  useEffect(() => {
    fetch(`https://cc-api-ku90.onrender.com/students/${id}`)
    .then(resp => resp.json())
    .then((data) => {

      setStudent(data)
    })
    .catch((error) => {
      console.log(error)
    })
  },[id])


  // console.log(student)


    const [bookings, setBookings] = useState([]);
    const [schedules, setSchedules] = useState([]);
  
    // to access the user object in a different component
    // const user = JSON.parse(localStorage.getItem("user"));
  
    // Flight Schedules
    useEffect(() => {
      fetch(
        `https://cc-api-ku90.onrender.com/flights_schedules?student_id=${student.id}`
      )
        .then((response) => response.json())
        .then((data) => setSchedules(data))
        .catch((error) => console.error(error));
    }, [student.id]);
  
    // Filter schedules for today's date
    const getSchedulesForToday = (studentId) => {
      const currentDate = new Date();
      return schedules.filter((schedule) => {
        const scheduleDate = new Date(schedule.date);
        return (
          scheduleDate.getDate() === currentDate.getDate() &&
          scheduleDate.getMonth() === currentDate.getMonth() &&
          scheduleDate.getFullYear() === currentDate.getFullYear() &&
          schedule.student.id === studentId
        );
      });
    };
    const today = getSchedulesForToday(student.id);
    const todayCount = today.reduce((acc) => acc + 1, 0);
  
    // Filter schedules for the current week
    const getSchedulesForCurrentWeek = (studentId) => {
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
          schedule.student.id === studentId
        );
      });
    };
    const weekly = getSchedulesForCurrentWeek(student.id);
    const weeklyCount = weekly.reduce((acc) => acc + 1, 0);
  
    // Filter schedules complete for the current month
    const getSchedulesCompleteMonthly = (studentId) => {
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
          schedule.student.id === studentId
        );
      });
    };
    const completed = getSchedulesCompleteMonthly(student.id);
    const completedCount = completed.reduce((acc) => acc + 1, 0);
  
    //  Monthly-bookings
    useEffect(() => {
      fetch(`https://cc-api-ku90.onrender.com/bookings?student_id=${student.id}`)
        .then((response) => response.json())
        .then((data) => setBookings(data))
        .catch((error) => console.error(error));
    }, [student.id]);
  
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
  
    const currentMonthBookings = getBookingsForCurrentMonth(student.id);
  
    // monthly count
    const allCount = currentMonthBookings.length;
  return (
    <div className="pl-4 md:pl-60">
      <Navbar />
      <div className="bg-white rounded-lg shadow-md grid grid-cols-3 pl-0 md:pl-16 p-6">
        {/* personal Details */}
        <div className="p-8 bord">
          <div className=" mb-4">
            <h1 className="text-9xl ">
              <ion-icon name="person-circle-outline"></ion-icon>
            </h1>
            <h3 className="text-lg font-bold">{`${student.first_name} ${student.last_name}`}</h3>
          </div>
          <div className="mb-4 px-4 py-8 bord border-black">
            <p className="">Email: <span className="text-blue-400">{student.email}</span></p>
            <p className="">Gender: <span className="text-blue-400">{student.gender}</span></p>
            <p className="">Birthday: <span className="text-blue-400">{student.birthday}</span> </p>
          </div>
        </div>

        {/* Flight Availability */}
       <div className="border-r">
       <h1 className="py-4 pl-16 border-b font-bold">{`${student.first_name} ${student.last_name}`} Eligibility</h1>
       <div className="p-16 pt-40  border-r">

          <div className="border border-black p-8">
            <p>ID/Passport:<span className="text-yellow-400">{student.id_number}</span></p>
            <p>License: <span className="text-yellow-400">{student.license}</span>  </p>
            <p>Phone Number:<span className="text-yellow-400 ">{student.phone_number}</span>   </p>
          </div>
        </div>
       </div>

        {/* Bookings */}
        <div className="">
          <h1 className="py-4 pl-16 border-b font-bold">{`${student.first_name} ${student.last_name}`} Bookings</h1>
          <div className="p-16 pt-40   ">
            <div className="border border-black p-8">
              <p>Today's Flights: <span className=" text-red-700">{todayCount}</span></p>
              <p>Upcoming Flights: <span className=" text-red-700">{weeklyCount}</span></p>
              <p>Total Flights: <span className=" text-red-700">{completedCount}</span></p>
            </div>
          </div>
        </div>
        <Link
          to="/liststudents"
          className="px-4 py-2 bg-blue-900 text-white text-center mt-32  col-span-4 shadow-md hover:bg-blue-600 hover:text-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          Back
        </Link>
      </div>
    </div>
  );
};

export default StudentCard;
