import React, { useState } from "react";
import StudentNavBar from "../StudentNavBar";
import { StudentSideBar } from "../StudentSideBar";
import MenuItems from "../MenuItems.json";

const BookFlight = () => {
  const [destinationFilter, setDestinationFilter] = useState("");
  const [instructorFilter, setInstructorFilter] = useState("");
  const [timeFilter, setTimeFilter] = useState("");

  const filteredFlights = MenuItems.flights.filter((flight) => {
    return (
      flight.to.toLowerCase().includes(destinationFilter.toLowerCase()) &&
      flight.instructor.name
        .toLowerCase()
        .includes(instructorFilter.toLowerCase()) &&
      (flight.departure_date + " " + flight.departure_time)
        .toLowerCase()
        .includes(timeFilter.toLowerCase())
    );
  });

  return (
    <div>
      <StudentNavBar />
      <StudentSideBar />
      <div className="pl-0 md:pl-60 mb-4">
        <div className="py-4 bg-blue-900">
          <h1 className=" text-white text-center text-2xl font-medium">
            Book Practice Flight
          </h1>
        </div>
        <div class="col-span-2 py-8 mb-4 shadow-lg mx-16 md:mx-0">
          <div class="flex flex-wrap items-center justify-center">
            <div class="w-full flex  sm:w-auto mb-4 sm:mb-0 sm:mr-4">
              <h1 className="border-2 border-gray-300 flex items-center">
                <ion-icon name="search-outline"></ion-icon>
                <span className="inline-block ml-4 mr-4">Search By:</span>
              </h1>
            </div>
            <div class="w-full sm:w-auto mb-4 sm:mb-0 sm:mr-4">
              <input
                type="text"
                placeholder="Search By Destination"
                class="border-gray-400 border rounded-md px-2 py-1 w-full"
                value={destinationFilter}
                onChange={(e) => setDestinationFilter(e.target.value)}
              />
            </div>
            <div class="w-full sm:w-auto mb-4 sm:mb-0 sm:mr-4">
              <input
                type="text"
                placeholder="Search By Time and Date"
                class="border-gray-400 border rounded-md px-2 py-1 w-full"
                value={timeFilter}
                onChange={(e) => setTimeFilter(e.target.value)}
              />
            </div>
            <div class="w-full sm:w-auto mb-4 sm:mb-0">
              <input
                type="text"
                placeholder="Search By Instructor"
                class="border-gray-400 border rounded-md px-2 py-1 w-full"
                value={instructorFilter}
                onChange={(e) => setInstructorFilter(e.target.value)}
              />
            </div>
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-4">
          {filteredFlights.map((flight, index) => (
            <div key={index} className="bg-white rounded-lg shadow-lg p-6">
              <h3 className="text-lg font-medium mb-2">
                {flight.from} to {flight.to}
              </h3>
              <div className="flex justify-between ">
                <table className="table-auto">
                  <tbody>
                    <tr>
                      <td className="font-medium">Date:</td>
                      <td>{flight.departure_date}</td>
                    </tr>
                    <tr>
                      <td className="font-medium">Time:</td>
                      <td>{flight.departure_time}</td>
                    </tr>
                    <tr>
                      <td className="font-medium">Instructor:</td>
                      <td>
                        {flight.instructor.name} ({flight.instructor.id})
                      </td>
                    </tr>
                  </tbody>
                </table>
                <img
                  alt=""
                  className=" h-5 w-12 "
                  src="https://capitalconnectaviation.com/wp-content/uploads/2021/10/ccalogo-1024x304.png"
                />
              </div>
              <button className="border-2 border-blue-900 text-blue-500 hover:border-white hover:bg-blue-500 hover:text-white rounded py-2 px-4 mt-72">
                Book Now
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default BookFlight;
