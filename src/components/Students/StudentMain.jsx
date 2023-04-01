import React from "react";

const StudentMain = () => {
  return (
    <div className="pl-0 md:pl-64 transition-all" id="main">
      <div className="p-4">
        <div className="relative">
          <img
            src="img/bg.svg"
            className="w-full h-72 object-cover rounded-lg"
            alt=""
          />
          <a
            href="a"
            className="absolute top-4 left-4 w-8 h-8 rounded-full bg-white/50 hover:bg-white flex items-center justify-center"
          >
            <i className="bx bx-edit-alt"></i>
          </a>
        </div>
        <div className="flex items-center gap-4 mt-4">
          <img
            src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT1n-NbIQ4c21T-zArgyHZR04jQSSInAtT1Og&usqp=CAU"
            className="w-28 h-28 object-cover rounded-full"
            alt=""
          />
          <div>
            <h2 className="text-2xl font-semibold mb-2">John Doe</h2>
            <span className="text-lg text-gray-500">johndoe@aviation.edu</span>
          </div>
          <a
            href="a"
            className="py-2 px-4 rounded bg-blue-600 sm:flex items-center gap-2 text-white hover:bg-blue-700 ml-auto hidden"
          >
            <i className="bx bx-edit-alt"></i>
            Edit Profile
          </a>
        </div>
        <p className="text-gray-500 text-lg mt-4 mb-8">
          Welcome to your aviation student dashboard. Here you can view your progress, manage your bookings, and interact with your instructors to book practice flights. Please make sure your fees balance is up to date before booking any flights.
        </p>
        <div>
          <div className="flex items-center gap-8 tab-indicator border-b border-gray-200">
            <span data-toggle="tab" data-target="#bookings" className="active">
              My Bookings
            </span>
            <span data-toggle="tab" data-target="#progress">
              My Progress
            </span>
            <span data-toggle="tab" data-target="#instructors">
              My Instructors
            </span>
          </div>
          <div className="tab-content mt-4" id="bookings">
            <h2 className="text-2xl font-semibold">My Bookings</h2>
            <p>You have no upcoming bookings.</p>
            <button className="bg-blue-600 text-white rounded-lg py-2 px-4 mt-4">
              Book Practice Flight
            </button>
          </div>
          <div className="tab-content mt-4 hidden" id="progress">
            <h2 className="text-2xl font-semibold">My Progress</h2>
            <p>Placeholder for progress chart.</p>
          </div>
          <div className="tab-content mt-4 hidden" id="instructors">
            <h2 className="text-2xl font-semibold">My Instructors</h2>
            <p>Placeholder for list of instructors.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StudentMain