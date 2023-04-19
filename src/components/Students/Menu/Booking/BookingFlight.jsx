import React, { useEffect, useState } from "react";
import StudentNavBar from "../../StudentNavBar";
import { StudentSideBar } from "../../StudentSideBar";
import TimeKeeper from "../../TimeKeeper";
import WeatherSet from "../../CurrenrWeather";

const BookingFlight = () => {
  const [studentName, setStudentName] = useState("");
  const [date, setDate] = useState("");
  const [aircraft, setAircraft] = useState("");
  const [instructor, setInstructor] = useState("");
  const [bookings, setBookings] = useState([]);
  const [formError, setFormError] = useState("");

  //fetch all instructors from backend
  useEffect(() => {
    fetch('https://cc-api-ku90.onrender.com/instructors')
    .then(resp => resp.json())
    .then((data) => {
      console.log(data)
    })
  })

  // to access the user object in a different component
  const user = JSON.parse(localStorage.getItem('user'));
  console.log(user)
  
  //return to login if user not found or not a student
  if (!user || user.type !== "Student") {
    window.location.href = "/";
    return null;
  }

  const handleSubmit = (e) => {
    e.preventDefault();
    // logic for submitting the form data
    if (studentName && date && aircraft && instructor && bookings.length < 3) {
      const bookingData = {
        studentName,
        date,
        aircraft,
        instructor,
      };
      setBookings([...bookings, bookingData]);
      console.log(bookings);
    } else {
      setFormError(
        "Cannot add booking. Please fill in all fields or remove a booking."
      );
      return;
    }
  };

  const countBookings = () => {
    return bookings.length;
  };

  return (
    <div className="">
      <StudentNavBar />
      <StudentSideBar />
      <div className="py-4 bg-blue-900 ">
        <h1 className=" text-white text-center text-2xl font-medium">
          Booking Flights
        </h1>
      </div>
      <div className="w-full   pb-32 md:pb-8  pl-0 md:pl-72 mx-auto flex justify-between space-x-0 md:space-x-8 flex-col md:flex-row   mt-4 ">
        <div className="w-full md:w-1/2">
        <div className="bg-white border-2 border-blue-900 mb-4 flex justify-between shadow-sm p-4 ">
          <h1 className="text-black text-2xl md:text-4xl font-semibold       ">
            Fill in The Booking Form
          </h1>
          <div className="flex flex-col">
            {/* <img
              className="w-72 h-6"
              src="https://capitalconnectaviation.com/wp-content/uploads/2021/10/ccalogo-1024x304.png"
              alt=""
            /> */}
            {/* <TimeKeeper /> */}
          </div>
          {/* <div>
          <WeatherSet />
          </div> */}
        </div>
        <form
          className="p-4 shadow-2xl border-2 border-blue-900"
          onSubmit={handleSubmit}
        >
          {formError && <div className="text-red-500 mb-4">{formError}</div>}
          <div className="mb-4">
            <label htmlFor="studentName" className="flex  font-medium mb-2">
              Student Name
            </label>
            <div className="flex flex-col md:flex-row space-y-4 md:space-y-0   space-x-0 md:space-x-4">
              <input
                type="text"
                id="studentName"
                placeholder="your first name here ..."
                className="w-full border-gray-300 border-2 rounded-md py-2 px-3"
                value={user.first_name}
                onChange={(e) => setStudentName(e.target.value)}
              />
              <input
                type="text"
                id="studentName"
                placeholder="your last name here ..."
                className="w-full border-gray-300 border-2 rounded-md py-2 px-3"
                value={user.last_name}
                onChange={(e) => setStudentName(e.target.value)}
              ></input>
            </div>
          </div>
          <div className="mb-4">
            <label htmlFor="date" className="block font-medium mb-2">
              Date
            </label>
            <input
              type="date"
              id="date"
              className="w-full border-2 border-gray-300 text-gray-400 rounded-md py-2 px-3"
              value={date}
              onChange={(e) => setDate(e.target.value)}
            />
          </div>
          <div className="mb-4">
            <label htmlFor="aircraft" className="block font-medium mb-2">
              Aircraft
            </label>
            <select
              id="aircraft"
              className="w-full border-gray-300 rounded-md py-2 px-3"
              value={aircraft}
              onChange={(e) => setAircraft(e.target.value)}
            >
              <option value="">Select an aircraft</option>
              <option value="Cessna 172">Cessna 172</option>
              <option value="Piper Cherokee">Piper Cherokee</option>
            </select>
          </div>
          <div className="mb-4">
            <label htmlFor="instructor" className="block font-medium mb-2">
              Instructor
            </label>
            <select
              id="instructor"
              className="w-full border-gray-300 rounded-md py-2 px-3"
              value={instructor}
              onChange={(e) => setInstructor(e.target.value)}
            >
              <option value="">Select an Instructor</option>
              <option value="Polly Inde">Polly Inde</option>
              <option value="Joan Ndunge">Joan Ndunge</option>
              <option value="Bit Man">Bit Man</option>
            </select>
          </div>

          <button
            type="submit"
            className="border-2 border-blue-900 text-blue-900 hover:border-blue-500 hover:text-blue-500 py-2 px-4 rounded-md"
          >
            Book
          </button>

        </form>
        <div className="border-2 border-blue-900 rounded-m mt-4 mb-4 p-8 ">
            <p className="text-black text-center font-serif  text-1xl md:text-4xl mt-4">
              Maximum: 3
              <span className="block"> Your Bookings: {countBookings()}</span>
            </p>
          </div>
        </div>

        <div className=" bg-white w-full md:w-1/2 mx-4  ">
        <WeatherSet />
      </div>
      </div>

    </div>
  );
};

export default BookingFlight;
