import React, {useState, useEffect} from "react";
import Navbar from "../../Navbar";
import AddUsers from "./AddUsers";
import CountItems from "./CountItems";
import ListInstructors from "./ListInstructors";
import ListStudents from "./ListStudents";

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
  return (
    <div>
      <Navbar />
      <div className="md:pl-64 flex bg-black">
            <CountItems
             students={data1}
            instructors={data2}
            bookings={data3}
            schedules={data4}
            />
      </div>
    </div>
  );
};

export default AdminDashboard;