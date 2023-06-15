import React, { useState, useEffect } from "react";

const TodayFlights = ({ date, today,  subtractHours }) => {
  const [currentTime, setCurrentTime] = useState(new Date().getTime());

  // to access the user object in a different component
  const user = JSON.parse(localStorage.getItem("user"));
  // count the number of upcoming bookings
  const count = today.reduce((acc) => acc + 1, 0);

  // function to calculate remaining time from now/live
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTime(new Date().getTime());
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  const getRemainingTime = (dateString) => {
    const remainingTimeInMs = new Date(dateString).getTime() - currentTime;
    const remainingTimeInSeconds = Math.floor(remainingTimeInMs / 1000);

    if (remainingTimeInSeconds <= 0) {
      return "Past deadline";
    }

    const seconds = remainingTimeInSeconds % 60;
    const minutes = Math.floor(remainingTimeInSeconds / 60) % 60;
    const hours = Math.floor(remainingTimeInSeconds / 3600) % 24;
    const days = Math.floor(remainingTimeInSeconds / 86400);

    return `${days}d ${hours}h ${minutes}m ${seconds}s`;
  };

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
              <div className=" py-16 border-b border-green-500 ">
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
                      <div className="text-2xl my-4 md:space-y-4">
                        <p className="font-medium text-center md:text-start">
                        {subtractHours(schedule.start_time, 3)}
                        </p>
                        <p className="font-medium text-center md:text-start">
                        {subtractHours(schedule.stop_time, 3)}
                        </p>
                      </div>

                      <div class="ml-0 md:ml-8 border-t md:border-0 border-black hover:text-lg px-8">
                      <h1 className="font-bold border-b border-black mb-2 text-center md:text-start hidden md:block ">Details</h1>

                        <p class="text-center">Aircraft: {schedule.aircraft}</p>

                        <p class="text-center">Duration: {schedule.duration}</p>
                        <p class="text-center">
                          Destination Type: {schedule.destination}
                        </p>
                      </div>
                      <div className="">
                        <h1 className="font-bold border-b border-black mb-2 text-center md:text-start ">Student</h1>
                        <p class=" text-center md:text-start "><span className="md:mr-4 ">
                        <ion-icon name="person-circle-outline"></ion-icon>
                        </span>
                          {schedule.student.first_name}{" "}
                          {schedule.student.last_name}
                        </p>
                        <p className="text-center md:text-start"><span className=" md:mr-4"><ion-icon name="call-outline"></ion-icon></span> {schedule.student.phone_number}</p>
                        <p className="text-center md:text-start"><span className="md:mr-4"><ion-icon name="mail-outline"></ion-icon></span> {schedule.student.email}</p>
                      </div>
                    </div>
                  </li>
                </div>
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

export default TodayFlights;
