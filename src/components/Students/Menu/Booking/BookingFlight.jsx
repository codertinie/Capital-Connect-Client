import React, { useState } from "react";
import StudentNavBar from "../../StudentNavBar";
import { StudentSideBar } from "../../StudentSideBar";

const BookingFlight = () => {
  const [studentName, setStudentName] = useState("");
  const [date, setDate] = useState("");
  const [aircraft, setAircraft] = useState("");
  const [instructor, setInstructor] = useState("");
  const [bookings, setBookings] = useState([]);
  const [formError, setFormError] = useState("");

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
   <div>
    <StudentNavBar/>
    <StudentSideBar />
    <div className="py-4 bg-blue-900">
          <h1 className=" text-white text-center text-2xl font-medium">
          Booking Flights
          </h1>
        </div>
    <div className="max-w-md mx-auto border-2 mt-4 border-blue-900 ">
      <form className="p-4" onSubmit={handleSubmit} >
        {formError && <div className="text-red-500 mb-4">{formError}</div>}
        <div className="mb-4">
          <label htmlFor="studentName" className="block font-medium mb-2">
            Student Name
          </label>
          <input
            type="text"
            id="studentName"
            placeholder="Your name here..."
            className="w-full border-gray-300 border-2 rounded-md py-2 px-3"
            value={studentName}
            onChange={(e) => setStudentName(e.target.value)}
          />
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
          className="bg-blue-500 hover:bg-blue-600 text-white py-2 px-4 rounded-md"
        >
          Submit
        </button>
        <div className="bg-blue-500 p-8 mt-4">
          <p className="text-white">Maximum: 3<span className="block"> Your Bookings: {countBookings()}</span></p>
        </div>
      </form>
    </div>

   </div>
  );
};

export default BookingFlight;
