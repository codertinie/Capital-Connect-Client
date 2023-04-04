import React from "react";
import StudentNavBar from "../StudentNavBar";
import { StudentSideBar } from "../StudentSideBar";
import MenuItems from "../MenuItems.json";

const FlightList = () => {
  return (
    <div>
      <StudentNavBar />
      <StudentSideBar />
      <div className="py-4 bg-blue-900">
          <h1 className=" text-white text-center text-2xl font-medium">
            Flights Summary
          </h1>
        </div>
      <div className="pl-0 md:pl-72 pr-4  mb-4">
        {/* <h2 className="text-4xl py-4 font-bold text-center mb-4">Flights</h2> */}
        <ul className="divide-y divide-gray-200">
          {MenuItems.flights.map((flight, index) => (
            <li key={index} className="py-4 flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-900">
                  {flight.from} → {flight.to}
                </p>
                <p className="text-sm text-gray-500">
                  {flight.departure_date} {flight.departure_time}
                </p>
              </div>
              <div>
                <p className="text-sm font-medium text-gray-900">
                  {flight.instructor.name}
                </p>
                <p className="text-sm text-gray-500">{flight.instructor.id}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default FlightList;
