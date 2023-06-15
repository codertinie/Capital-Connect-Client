import React from "react";
import AdminData from "../../../Admin/AdminData.json";

const CompletedFlights = ({ completed, subtractHours }) => {
  const thirtyDaysInMs = 30 * 24 * 60 * 60 * 1000; // milliseconds in 30 days
  const currentDate = new Date().getTime(); // current date in milliseconds

  // count the number of complete-schedules
  const count = completed.reduce((acc) => acc + 1, 0);

  // to access the user object in a different component
  const user = JSON.parse(localStorage.getItem("user"));
  console.log(completed);

  return (
    <div>
      <h2 className="pt-8 border-b font-bold"> Completed Bookings</h2>
      {completed.length === 0 ? (
        <div>
          <p className="py-8 border-b">No completed flights within 30 days.</p>
          <a href="bookingflight">
            <button
              className="border-2 border-blue-900 text-blue-900
            hover:border-blue-500 hover:text-blue-500 rounded py-2 px-4 mt-24"
            >
              Add Booking
            </button>
          </a>
        </div>
      ) : (
        <div className="">
          <p className="py-4 border-b">
            {" "}
            <span className=" border border-black px-2 rounded-full ">
              {count}
            </span>{" "}
            Flight(s) Completed this month
          </p>
          <p className="inline-block hover:te bg-blue-200 p-2 border-b   ">
            Add more
            <a href="bookingflight">
              <span className="ml-2 text-sm  inline-block transform hover:rotate-90">
                <ion-icon name="add-circle-outline"></ion-icon>
                {/* <ion-icon name="add-outline"></ion-icon> */}
              </span>
            </a>
          </p>
          <p className="text-center space-x-4 font-bold">
            {user.first_name ? user.first_name.toUpperCase() : user.email}{" "}
            <span>
              {user.last_name ? user.last_name.toUpperCase() : user.last_name}
            </span>
          </p>

          <ul>
            {completed.map((schedule, index) => (
              <div className="py-16 border-b border-blue-900 bg-white space-x-4 ">
                <li key={index}>
                  <p className="">#{schedule.id}</p>
                  <div className="flex flex-col md:flex-row p-4 bg-blue-900">
                    <div className="   md:border-r border-black px-0 md:px-16 space-y-8">
                      {/* <p className="text-2xl text-center font-medium">
                        {booking.studentName}
                      </p> */}
                      <p className="text-2xl text-center font-medium">
                        {schedule.date}
                      </p>
                      <p className="text-center border  border-black text-green-600">
                        <span className="block">
                          {subtractHours(schedule.start_time, 3)}
                        </span>
                        <p>{subtractHours(schedule.stop_time, 3)}</p>
                      </p>
                    </div>
                    <div className="ml-0 md:ml-16 pt-2  border-t md:border-0 border-black  hover:text-lg   px-4 md:px-8">
                      <p className="text-center">
                        Aircraft: {schedule.aircraft}
                      </p>
                      <p className="text-center">
                        Instructor: {schedule.instructor.first_name}{" "}
                        {schedule.instructor.last_name}
                      </p>

                      <p className="text-center">
                        Duration: {schedule.duration}
                      </p>
                      <p className="text-center">
                        Destination Type: {schedule.destination}
                      </p>
                    </div>
                  </div>
                </li>
              </div>
            ))}
            <div className="flex justify-between">
              <a href="bookingflight">
                <button
                  className="border border-blue-900 text-blue-900 text-xs md:text-sm hover:text-lg
                   hover:border-blue-500 hover:text-blue-500 rounded py-2 px-2 md:px-4 mt-4"
                >
                  Add More Booking
                </button>
              </a>
              <a href="flightstable">
                <button
                  className="border border-blue-900 text-xs md:text-sm text-blue-900 hover:text-lg
                   hover:border-blue-500 hover:text-blue-500 rounded py-2 px-2 md:px-4 mt-4"
                >
                  View Flights Table
                </button>
              </a>
            </div>
          </ul>
        </div>
      )}
    </div>
  );
};

export default CompletedFlights;
