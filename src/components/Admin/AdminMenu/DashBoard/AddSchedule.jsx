import React, { useState, useEffect } from "react";

const AddSchedule = () => {
  const [instructors, setInstructors] = useState([]);
  const [students, setStudents] = useState([]);
  const [instructor, setInstructor] = useState("");
  const [student, setStudent] = useState("");
  const [date, setDate] = useState("");
  const [destination, setDestination] = useState("");
  const [duration, setDuration] = useState("");
  const [startTime, setStartTime] = useState("");
  const [stopTime, setStopTime] = useState("");
  const [aircraft, setAircraft] = useState("");
  const [formError, setFormError] = useState("");

  useEffect(() => {
    fetch("https://cc-api-ku90.onrender.com/students")
      .then((resp) => resp.json())
      .then((data) => {
        setStudents(data);
      });
  }, []);

  useEffect(() => {
    fetch("https://cc-api-ku90.onrender.com/instructors")
      .then((resp) => resp.json())
      .then((data) => {
        setInstructors(data);
      });
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    // logic for submitting the form data
    if (
      date &&
      destination &&
      duration &&
      aircraft &&
      instructor &&
      startTime &&
      stopTime &&
      student &&
      instructor
    ) {
      const scheduleData = {
        student_id: student,
        date,
        aircraft,
        instructor_id: instructor,
        destination,
        duration,
        startTime,
        stopTime,
      };
      //handle API integration
      console.log(scheduleData);
      fetch("https://cc-api-ku90.onrender.com/flights_schedules", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(scheduleData),
      })
        .then((response) => response.json())
        .then((data) => {
          console.log(data);
          //show success message
          console.log("schedule added succesfully");
        });
    } else {
      setFormError(
        "Cannot add schedule. Please fill in all fields or remove a schedule."
      );
      return;
    }
  };

  return (
    <div className="bg-white rounded-md shadow-md p-4 mb-8">
      <h2 className="text-lg font-medium mb-4 border-b border-black">Add Schedule</h2>
      <form onSubmit={handleSubmit} className="bg-cyan-400  grid grid-cols-4 rounded-md space-x-6 px-4 shadow-2xl">

        {/* student */}
      <div className="col-span-2 ">
         <label
            className="block text-center text-gray-700 font-medium text-2xl mb-2"
            htmlFor="student"
          >
            Student
          </label>
          <select
            id="student"
            className="w-full  text-center h-10 rounded-full"
            value={student}
            onChange={(e) => setStudent(e.target.value)}
          >
            <option className="p-4" value="student">Select a Student</option>
            {students.map((student) => (
              <option key={student.id} id={student.id} value={student.id}>
                {student.first_name} {student.last_name}
              </option>
            ))}
          </select>
         </div>

         {/* Date */}
         <div className="col-span-2 ">
         <label
            className="block font-medium text-gray-700 text-center text-2xl mb-2"
            htmlFor="date"
          >
            Date
          </label>
          <input
            type="date"
            id="date"
            name="date"
            className="w-full h-10 text-center rounded-full p-4 text-gray-700"
            onChange={(e) => setDate(e.target.value)}
          />
         </div>



        <div className="mb-4 ">


          <div className="mb-4 pt-8 space-y-4">
            {/* <label
              className="block text-gray-700 font-medium mb-0"
              htmlFor="instructor"
            >
              Instructor
            </label> */}
            <select
              id="instructor"
              className="w-full border-gray-300 rounded-md h-10 text-center px-4"
              value={instructor}
              onChange={(e) => setInstructor(e.target.value)}
            >
              <option value="">Select an Instructor</option>
              {instructors.map((instructor) => (
                <option
                  key={instructor.id}
                  id={instructor.id}
                  value={instructor.id}
                >
                  {instructor.first_name} {instructor.last_name}
                </option>
              ))}
            </select>

            <div className="mb-4">
            {/* <label htmlFor="aircraft" className="block font-medium">
              Aircraft
            </label> */}

            <select
              id="aircraft"
              name="aircraft"
              type="text"
              className="w-full border-gray-300 rounded-md h-10 text-center px-4"
              value={aircraft}
              onChange={(e) => setAircraft(e.target.value)}
            >
              <option value="">Aircraft</option>
              <option value="X-Country">X-C99</option>
              <option value="Circuit">Cir890cuit</option>
              <option value="Local">Loc4457al</option>
            </select>
          </div>
          </div>
        </div>
        {/* <div className="mb-4">
        <label
          className="block text-gray-700 font-medium mb-2"
          htmlFor="code"
        >
          Booking Code
        </label>
        <input
          className="border-gray-400 border-2 p-2 w-full"
          type="code"
          name="code"
          id="code"
          onChange={handleChange}
        />
      </div> */}


        {/* # Destination */}
        <div className="mb-4 pt-8 space-y-4">


          <select
            id="destination"
            name="destination"
            type="text"
            className="w-full border-gray-300 rounded-md h-10 text-center px-4"
            value={destination}
            onChange={(e) => setDestination(e.target.value)}
          >
            <option value="">Destination Type</option>
            <option value="X-Country">X-Country</option>
            <option value="Circuit">Circuit</option>
            <option value="Local">Local</option>
          </select>
          <select
            id="duration"
            type="text"
            name="duration"
            className="w-full border-gray-300 rounded-md h-10 text-center px-4"
            value={duration}
            onChange={(e) => setDuration(e.target.value)}
          >
            <option value="">Select Duration</option>
            <option value="1 Hr">1 Hr</option>
            <option value="3 Hrs">3 Hrs</option>
            <option value="5 Hrs">5 Hrs</option>
          </select>
        </div>
        {/* aircraft */}

        {/* Flying time */}
        <div className="mb-8 col-span-2 pt-8 space-y-4 ">
          <div
            className="block text-gray-700 bg-white p-2 rounded-md font-medium  text-center  "
            htmlFor="flying_time"
          >
            Start & Stop
          </div>
          <div className="flex space-x-4 h-10">
            <input
              type="time"
              id="startTime"
              name="startTime"
              className="w-full border-2 border-gray-300 text-gray-400 rounded-md py-2 px-3"
              value={startTime}
              onChange={(e) => setStartTime(e.target.value)}
            />
            {/* <div className="mt-4 flex-col">
        <ion-icon name="arrow-forward-sharp"></ion-icon>
        <ion-icon name="arrow-back-sharp"></ion-icon>
        </div> */}
            <input
              type="time"
              id="stopTime"
              name="stopTime"
              className="w-full border-2 border-gray-300 text-gray-400 rounded-md py-2 px-3"
              value={stopTime}
              onChange={(e) => setStopTime(e.target.value)}
            />
          </div>
        </div>

        {/* <button
          className="bg-gray-400 hover:bg-gray-600 text-white font-medium py-2 px-4 rounded-md"
          type="button"
          onClick=''
        >
          Cancel
        </button> */}
      </form>
      <button
        className="bg-cyan-400 w-full border-t border-white hover:bg-cyan-500 text-gray-700 font-medium py-2 px-4 hover:text-3xl text-2xl  rounded-md shadow-2xl  mr-2"
        type="submit"
      >
        Submit
      </button>
    </div>
  );
};

export default AddSchedule;
