import React, {useState, useEffect} from "react";
import Navbar from "../../Navbar";
import AddUsers from "./AddUsers";
import CountItems from "./CountItems";
import ListInstructors from "./ListInstructors";
import ListStudents from "./ListStudents";
import BackTop from "../../BackTop";

const AdminDashboard = () => {
  const [students, setStudents] = useState([]);
  const[instructors, setInstructors] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [schedules, setSchedules] = useState([]);
  // count-students
  useEffect(() => {
    fetch("https://cc-api-ku90.onrender.com/students")
      .then((resp) => resp.json())
      .then((data) => {
        console.log(data);
        setStudents(data);
      });
  }, []);
  const data1 = students.map((student) => ({
    id: student.id,
    name: `${student.first_name} ${student.last_name}`,
    email: student.email,
    gender: student.gender,
    phone_number: student.phone_number,
  }));

  // instructors
  useEffect(() => {
    fetch("https://cc-api-ku90.onrender.com/instructors")
    .then(resp => resp.json())
    .then((data) => {
      console.log(data)
      setInstructors(data)
    })
  },[])

    const data2 = instructors.map((instructor) => ({
        id: instructor.id,
        name: `${instructor.first_name} ${instructor.last_name}`,
        email:instructor.email,
        gender: instructor.gender
      }));

      // Bookings

      useEffect(() => {
        fetch(`https://cc-api-ku90.onrender.com/bookings`)
          .then((response) => response.json())
          .then((data) => setBookings(data))
          .catch((error) => console.error(error));
      }, []);
      console.log(bookings)

      const data3 = bookings.map((booking) => ({
        date: booking.date,
        studentName: `${booking.student.first_name} ${booking.student.last_name}`,
        aircraft: booking.aircraft,
        instructor: `${booking.instructor.first_name} ${booking.instructor.last_name}`,
        destinationtype: booking.destinationtype,
        duration: booking.duration,
      }));

      // SChedules

  useEffect(() => {
    fetch(`https://cc-api-ku90.onrender.com/flights_schedules`)
      .then((response) => response.json())
      .then((data) => setSchedules(data))
      .catch((error) => console.error(error));
  }, []);
  console.log(schedules)

  // All Schedules
  const data4 = schedules.map((schedule) => {
    const startTime = new Date(schedule.start_time);
    const stopTime = new Date(schedule.stop_time);

    startTime.setHours(startTime.getHours() - 3);
    stopTime.setHours(stopTime.getHours() - 3);

    const timeOptions = { hour: 'numeric', minute: 'numeric' };

    return {
      date: schedule.date,
      student: `${schedule.student.first_name} ${schedule.student.last_name}`,
      aircraft: schedule.aircraft,
      instructor: `${schedule.instructor.first_name} ${schedule.instructor.last_name}`,
      destination: schedule.destination,
      duration: schedule.duration,
      startTime: startTime.toLocaleTimeString(undefined, timeOptions),
      stopTime: stopTime.toLocaleTimeString(undefined, timeOptions)
    };
  });

  // Today fLights/schedule
   const todaySchedules = data4.filter((schedule) => {
    const today = new Date();
    const scheduleDate = new Date(schedule.date);
    return (
      today.getFullYear() === scheduleDate.getFullYear() &&
      today.getMonth() === scheduleDate.getMonth() &&
      today.getDate() === scheduleDate.getDate()
    );
  });



  // weekly
  const weeklyFlights = data4.filter((schedule) => {
    const today = new Date();
    const scheduleDate = new Date(schedule.date);
    const startOfWeek = new Date(
      today.setDate(today.getDate() - today.getDay())
    );
    const endOfWeek = new Date(
      today.setDate(today.getDate() - today.getDay() + 6)
    );

    return scheduleDate >= startOfWeek && scheduleDate <= endOfWeek;
  });

    // recentFlights
    const today = new Date(); // Get today's date

    const recentFlights = data4
      .filter((flight) => {
        const flightDate = new Date(flight.date); // Assuming each flight object has a "date" property
        return flightDate >= today.setHours(0, 0, 0, 0); // Filter flights with dates equal to or greater than today
      })
      .sort((a, b) => {
        const dateA = new Date(a.date); // Assuming each flight object has a "date" property
        const dateB = new Date(b.date); // Assuming each flight object has a "date" property

        // Sort by date first
        if (dateA < dateB) {
          return -1;
        } else if (dateA > dateB) {
          return 1;
        } else {
          // If the dates are the same, sort by startTime
          const startTimeA = new Date("1970/01/01 " + a.startTime.toUpperCase());
          const startTimeB = new Date("1970/01/01 " + b.startTime.toUpperCase());
          return startTimeA - startTimeB;
        }
      })
      .slice(0, 20);


  //Monthly
  const monthlyFlights = data4.filter((schedule) => {
    const today = new Date();
    const scheduleDate = new Date(schedule.date);
    return (
      today.getFullYear() === scheduleDate.getFullYear() &&
      today.getMonth() === scheduleDate.getMonth()
    );
  });

  return (
    <div>
      <Navbar />
      <div className="md:pl-64 flex bg-gray-100">
            <CountItems
             students={data1}
            instructors={data2}
            bookings={data3}
            schedules={data4}
            todays={todaySchedules}
            recents={recentFlights}
            weekly={weeklyFlights}
            monthly={monthlyFlights}
            />
      </div>
      <BackTop/>
    </div>
  );
};

export default AdminDashboard;