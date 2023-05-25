import React, { useState, useEffect } from "react";
import AdminData from "../../../Admin/AdminData.json";
import TimeKeeper from "../../TimeKeeper";

const UpcomingFlights = ({date, weekly}) => {
  const [currentTime, setCurrentTime] = useState(new Date().getTime());
  const sevenDaysInMs = 7 * 24 * 60 * 60 * 1000; // milliseconds in 7 days
  const currentDate = new Date().getTime(); // current date in milliseconds




  // count the number of weekly schedules
  const count = weekly.reduce((acc) => acc + 1, 0);

  // function to calculate remaining time from now/live
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTime(new Date().getTime());
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  const getRemainingTime = (dateString) => {
    const currentTime = new Date().getTime();
    const targetTime = new Date(dateString).getTime();
    const remainingTimeInMs = targetTime - currentTime;

    if (remainingTimeInMs <= 0) {
      return "Past deadline";
    }

    const remainingTimeInSeconds = Math.floor(remainingTimeInMs / 1000);
    const seconds = remainingTimeInSeconds % 60;
    const minutes = Math.floor(remainingTimeInSeconds / 60) % 60;
    const hours = Math.floor(remainingTimeInSeconds / 3600) % 24;
    const days = Math.floor(remainingTimeInSeconds / 86400);

    return `${days}d ${hours}h ${minutes}m ${seconds}s`;
  };

  const subtractHours = (timeString, hours) => {
    const date = new Date(timeString);
    date.setHours(date.getHours() - hours);
    return date.toLocaleTimeString(undefined, {
      hour: "numeric",
      minute: "numeric",
    });
  };


  return (
    <div>
      <h2 className="pt-8 border-b font-bold"> Upcoming Flights</h2>
      {weekly.length === 0 ? (
        <div>
          <p className="py-8 border-b">No upcoming flights within 7 days.</p>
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
          <p className="pt-4 border-b "><span className=" border border-black px-2 rounded-full ">{count}</span> Flight(s) left this week</p>
          <p className="inline-block hover:te bg-blue-200 p-2 border-b   ">
            Add more
            <a href="bookingflight">
              <span className="ml-2 text-sm  inline-block transform hover:rotate-90">
                <ion-icon name="add-circle-outline"></ion-icon>
                {/* <ion-icon name="add-outline"></ion-icon> */}
              </span>
            </a>
          </p>

          <ul>
            {weekly
            .sort((a, b) => new Date(b.date) - new Date(a.date)) // Sort in descending order based on the date
            .map((schedule, index) => (
              <div className=" py-16 border-b key={index} ">
                <p className="font-bold text-2xl text-center mb-8">
                  #{schedule.code}
                </p>
                <div className="mx-4">
                  <p className=" text-center">
                    {/* <span className="inline-block">
                      {date}
                    </span> */}
                    <p className="text-2xl font-medium text-center">
                          {schedule.date}
                        </p>
                    <span className="text-red-500 block">
                      {getRemainingTime(schedule.date)}
                    </span>

                  </p>
                </div>
                <div className="  bg-white space-x-4 ">
                  <li className="" key={index}>
                    <div className=" p-4 bg-yellow-400 flex flex-col md:flex-row ">
                      <div className=" md:border-r border-black px-16 space-y-2">
                      <p className="text-center border p-2   border-black text-green-600">
                          {subtractHours(schedule.start_time, 3)}{" "}
                          <span className="block ">
                            <p>{subtractHours(schedule.stop_time, 3)}</p>
                          </span>{" "}
                        </p>
                        <p></p>
                        {/* <p className="text-2xl font-medium text-center">
                          {schedule.studentName}
                        </p> */}

                      </div>
                      <div className="ml-0 md:ml-8  pt-2 border-t md:border-0 border-black  hover:text-lg   px-8">
                        <p className="text-center">
                          Aircraft: {schedule.aircraft}
                        </p>
                        <p className="text-center">
                          Instructor: {schedule.instructor.first_name} {schedule.instructor.last_name }
                        </p>

                        <p className="text-center">
                          Duration: {schedule.duration}
                        </p>
                        <p className="text-center">
                          Destination Type: {schedule.destinationType}
                        </p>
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

export default UpcomingFlights;
