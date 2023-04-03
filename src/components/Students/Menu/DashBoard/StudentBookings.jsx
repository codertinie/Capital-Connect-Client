import React, { useState } from "react";

const StudentBookings = () => {
    const [activeTab, setActiveTab] = useState("bookings");

  const handleTabClick = (tab) => {
    setActiveTab(tab);
  };

  return (
    <div className="mt-4 p-4 bg-white shadow-lg">
          <div className="py-4 bg-blue-900">
            <h1 className=" text-white text-center text-2xl font-medium">
              My Bookings
            </h1>
          </div>
          <div className="flex items-center gap-8 tab-indicator border-b border-gray-200">
            <span
              onClick={() => handleTabClick("bookings")}
              className={`${
                activeTab === "bookings"
                  ? "active border-b-2 border-blue-500"
                  : ""
              } cursor-pointer`}
            >
              UpComing
            </span>
            <span
              onClick={() => handleTabClick("progress")}
              className={`${
                activeTab === "progress"
                  ? "active border-b-2 border-blue-500"
                  : ""
              } cursor-pointer`}
            >
              Cancelled
            </span>
            <span
              onClick={() => handleTabClick("instructors")}
              className={`${
                activeTab === "instructors"
                  ? "active border-b-2 border-blue-500"
                  : ""
              } cursor-pointer`}
            >
              Completed
            </span>
          </div>
          <div
            className={`tab-content mt-4 ${
              activeTab === "bookings" ? "" : "hidden"
            }`}
            id="bookings"
          >
            <h2 className="text-2xl font-semibold">UpComing</h2>
            <p>You have no upcoming bookings.</p>
          </div>
          <div
            className={`tab-content mt-4 ${
              activeTab === "progress" ? "" : "hidden"
            }`}
            id="progress"
          >
            <h2 className="text-2xl font-semibold">Cancelled</h2>
            <p>You have no events.</p>
          </div>
          <div
            className={`tab-content mt-4 ${
              activeTab === "instructors" ? "" : "hidden"
            }`}
            id="instructors"
          >
            <h2 className="text-2xl font-semibold">Completed</h2>
            <p>You have no events.</p>
          </div>
          <button className="border-2 border-blue-900 text-blue-500 hover:border-white hover:bg-blue-500 hover:text-white rounded py-2 px-4 mt-72">
            Book Practice Flight
          </button>
        </div>
  )
}

export default StudentBookings