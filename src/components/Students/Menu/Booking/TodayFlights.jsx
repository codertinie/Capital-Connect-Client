import React, { useState, useEffect } from "react";

const TodayFlights = ({ date, today, subtractHours }) => {
  const [currentTime, setCurrentTime] = useState(new Date().getTime());

  // to access the user object in a different component
  const user = JSON.parse(localStorage.getItem("user"));
  // count the number of today flights
  const count = today.reduce((acc) => acc + 1, 0);



  // function to calculate remaining time from now/live

  return (
    <div>
      <h2 className="pt-8 border-b font-bold"> Today's Flights</h2>
      {today.length === 0 ? (
        <div>
          <p className="py-8 border-b">No flights Today.</p>
          <a href="bookingflight">
            <button
              className="border-2 border-blue-900 text-blue-900
            hover:border-blue-500 hover:text-blue-500 rounded hover:text-xs py-2 px-4 mt-24"
            >
              Add Booking
            </button>
          </a>
        </div>
      ) : (
        <div className="">
          <p className="pt-4 border-b ">
            <span className=" border border-black px-2 rounded-full ">
              {count}
            </span>{" "}
            Flight(s) Today
          </p>
          <p className="inline-block hover:te bg-blue-200 p-2 border-b   ">
            Add more
            <a href="bookingflight">
              <span className="ml-2 text-sm  inline-block transform  hover:rotate-90">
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
            {today.map((schedule) => (
              <div className=" py-16 border-b ">
                <p className="font-bold text-2xl text-center mb-8">
                  #{schedule.id}
                </p>

                <div className="mx-4">
                  <p className=" text-center">
                    <span className="inline-block">{date}</span>
                  </p>
                </div>
                <div className="  bg-white space-x-4 ">
                  <li key={user}>
                    <div className=" p-4 bg-green-500 md:flex justify-between  ">
                      <table class=" p-2  px-16 space-y-2">
                        <tr>
                          <td
                            colspan="2"
                            class="text-2xl font-medium text-center"
                          >
                            Start/Stop
                          </td>
                        </tr>
                        <tr>
                          <td class="text-center border p-2 border-black text-white">
                            {subtractHours(schedule.start_time, 3)}
                          </td>
                          <td class="text-center border p-2 border-black text-white">
                            {subtractHours(schedule.stop_time, 3)}
                          </td>
                        </tr>
                        <tr>
                          <td colspan="2"></td>
                        </tr>
                        <tr>
                          <td
                            colspan="2"
                            class="text-2xl font-medium text-center"
                          >
                            {schedule.date}
                          </td>
                        </tr>
                      </table>

                      <div class="ml-0 md:ml-8 pt-2 border-t md:border-0 border-black hover:text-lg px-8">
                        <p class="text-center">Aircraft: {schedule.aircraft}</p>

                        <p class="text-center">Duration: {schedule.duration}</p>
                        <p class="text-center">
                          Destination Type: {schedule.destination}
                        </p>
                      </div>
                      <div className="">
                        <p class=" text-center md:text-start font-bold">
                          Instructor: {schedule.instructor.first_name}{" "}
                          {schedule.instructor.last_name}
                        </p>
                        <p className="text-center md:text-start">Call instructor: {schedule.instructor.phone_number}</p>
                        <p className="text-center md:text-start">Email instructor: {schedule.instructor.email}</p>
                      </div>
                    </div>
                  </li>
                </div>
              </div>
            ))}
            <a href="bookingflight">
              <button
                className="border-2 border-blue-900 text-blue-900 hover:text-lg
                   hover:border-blue-500 hover:text-blue-500 rounded py-2 px-4 mt-4"
              >
                Add More Booking
              </button>
            </a>
          </ul>
        </div>
      )}
    </div>
  );
};

export default TodayFlights;
