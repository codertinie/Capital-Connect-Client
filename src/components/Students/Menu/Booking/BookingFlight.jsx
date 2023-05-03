import React, { useEffect, useState } from "react";
import StudentNavBar from "../../StudentNavBar";
import { StudentSideBar } from "../../StudentSideBar";
import TimeKeeper from "../../TimeKeeper";
import WeatherSet from "../../CurrenrWeather";

const BookingFlight = () => {
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [date, setDate] = useState("");
  const [destination, setDestination] = useState("");
  const [duration, setDuration] = useState("");
  const [startTime, setStartTime] = useState("");
  const [stopTime, setStopTime] = useState("");
  const [aircraft, setAircraft] = useState("");
  const [instructor, setInstructor] = useState("");
  const [bookings, setBookings] = useState([]);
  const [formError, setFormError] = useState("");
  const [instructors, setInstructors] = useState([]);

  //fetch all instructors from backend
  useEffect(() => {
    fetch("https://cc-api-ku90.onrender.com/instructors")
      .then((resp) => resp.json())
      .then((data) => {
        setInstructors(data);
        // console.log(data);
      });
  },[]);

  // to access the user object in a different component
  const user = JSON.parse(localStorage.getItem("user"));
  // console.log(user);

  //return to login if user not found or not a student
  if (!user || user.type !== "Student") {
    window.location.href = "/";
    return null;
  }

  const handleSubmit = (e) => {
    e.preventDefault();
    // logic for submitting the form data
    if (
      date &&
      // startTime &&
      // stopTime &&
      destination &&
      duration &&
      aircraft &&
      instructor &&
      bookings.length < 3
    ) {
      const bookingData = {
        student_id: user.id.toString(),
        date,
        aircraft,
        instructor_id: instructor,
        destinationtype: destination,
        duration,
      };
      //handle API integration
      console.log(bookingData);
      fetch("https://cc-api-ku90.onrender.com/bookings", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(bookingData)
      })
      .then((response) => response.json())
      .then((data) => {
        console.log(data)
        //show success message
        console.log("Booking added succesfully")
      })
      
    } else {
      setFormError(
        "Cannot add booking. Please fill in all fields or remove a booking."
      );
      return;
    }
  };

  const handleBookingUpdate = () => {
    // console.log(bookingData)
  }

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
        <div className="w-full md:w-1/2 shadow-2xl ">
          <div className="bg-white border-b border-blue-900 mb-4 flex justify-between shadow-sm p-4 ">
            <h1 className="text-black text-2xl md:text-4xl font-semibold       ">
              Fill in The Booking Form
            </h1>
          </div>
          <form className="p-4  bord border-blue-900" onSubmit={handleSubmit}>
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
                  onChange={(e) => setFirstName(e.target.value)}
                />
                <input
                  type="text"
                  id="studentName"
                  placeholder="your last name here ..."
                  className="w-full border-gray-300 border-2 rounded-md py-2 px-3"
                  value={user.last_name}
                  onChange={(e) => setLastName(e.target.value)}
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
            {/* Flying time */}
            {/* <div className="mb-4">
              <label
                className="block text-gray-700 font-medium mb-2"
                htmlFor="flying_time"
              >
                Flying Time
              </label>
              <div className="flex flex-col md:flex-row space-y-4 md:space-y-0   space-x-0 md:space-x-4">
                <input
                  type="time"
                  id="startTime"
                  className="w-full border-2 border-gray-300 text-gray-400 rounded-md py-2 px-3"
                  value={startTime}
                  onChange={(e) => setStartTime(e.target.value)}
                />
                <div className="mt-4 flex-col">
                  <ion-icon name="arrow-forward-sharp"></ion-icon>
                  <ion-icon name="arrow-back-sharp"></ion-icon>
                </div>
                <input
                  type="time"
                  id="stopTime"
                  className="w-full border-2 border-gray-300 text-gray-400 rounded-md py-2 px-3"
                  value={stopTime}
                  onChange={(e) => setStopTime(e.target.value)}
                />
              </div>
            </div> */}
            {/* Destination */}
            <div className="mb-4">
              <label htmlFor="detination" className="block font-medium mb-2">
                Destination
              </label>
              <div className="flex flex-col md:flex-row space-y-4 md:space-y-0   space-x-0 md:space-x-4">
                <select
                  id="destination"
                  className="w-full border-gray-300 rounded-md py-2 px-3"
                  value={destination}
                  onChange={(e) => setDestination(e.target.value)}
                >
                  <option value="">Select Destination Type</option>
                  <option value="X-country">X-Country</option>
                  <option value="Circuit">Circuit</option>
                  <option value="Local">Local</option>
                </select>
                <select
                  id="duration"
                  className="w-full border-gray-300 rounded-md py-2 px-3"
                  value={duration}
                  onChange={(e) => setDuration(e.target.value)}
                >
                  <option value="">Select Duration</option>
                  <option value="1 Hr">1 Hr</option>
                  <option value="3 Hrs">3 Hrs</option>
                  <option value="5 Hrs">5 Hrs</option>
                </select>
              </div>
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
                {instructors.map((instructor) => (
                  <option key={instructor.id} 
                  id= {instructor.id}
                  value={instructor.id}>
                    {instructor.first_name} {instructor.last_name}
                  </option>
                ))}
              </select>
            </div>

            <button
              type="submit"
              className="border-2 border-blue-900 text-blue-900 hover:border-blue-500 hover:text-blue-500 py-2 px-4 rounded-md"
            >
              Book
            </button>
          </form>
          <div className="border-t bg-blue-200 border-blue-900 rounded-m mt-4  p-8 ">
            <p className="text-black text-center font-serif  text-1xl md:text-4xl mt-4">
              Maximum: 3
              <span className="block"> Your Bookings: {countBookings()}</span>
            </p>
          </div>
        </div>
        {/* <div className="border-r border-blue-900 w-2 h-full">
        </div> */}

        <div className=" bg-white w-full md:w-1/2 mx-4  ">
          <WeatherSet />
        </div>
      </div>
    </div>
  );
};

export default BookingFlight;
