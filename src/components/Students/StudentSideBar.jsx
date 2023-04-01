import React, { useState } from "react";
import { Link } from "react-router-dom";

export const StudentSideBar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [showInternships, setShowInternships] = useState(false);
  const [showCourse, setShowCourse] = useState(false);


  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  const toggleInterships = () => {
    setShowInternships(!showInternships);
  };

  const toggleCourses = () => {
    setShowCourse(!showCourse);
  };

  return (
    <div
    className="fixed top-16 transition-all overflow-hidden left-0 w-64 bg-white border-r
     border-gray-200 bottom-0 sidebar-collapse z-40 hidden sm:block"
    id="sidebar"
    >
      <a href="/" className="p-4 flex items-center gap-4 hover:bg-blue-50">
        <img
          src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT1n-NbIQ4c21T-zArgyHZR04jQSSInAtT1Og&usqp=CAU"
          className="w-16 aspect-square object-cover rounded"
          alt=""
        />
        <div className="whitespace-nowrap sidebar-user-profile">
          <h3 className="text-lg font-semibold mb-1">John Doe</h3>
          <span className="py-1 px-2 rounded-full bg-indigo-600 text-white text-sm font-medium">
            Aviation Student
          </span>
        </div>
      </a>
      <div className="py-4">
        <span className="text-sm text-gray-500 uppercase ml-4 inline-block mb-2 sidebar-menu-title">
          Menu
        </span>
        <ul className="sidebar-menu">
          <li>
            <a href="/" className="active">
              <ion-icon name="grid-sharp"></ion-icon>
              Dashboard
            </a>
          </li>
          <li>
            <a href="/">
              <ion-icon name="person-circle-sharp"></ion-icon>
              Profile
            </a>
          </li>
          <li className="relative">
            <a href="/">
              <ion-icon name="airplane-sharp"></ion-icon>
              Book a Practice Flight
            </a>
            <ul className="sidebar-dropdown hidden ml-4 border-l border-blue-600 absolute top-full left-0 mt-2 w-full sm:w-64 sm:static sm:ml-0 sm:border-0">
              <li>
                <a href="/">View Available Flights</a>
              </li>
              <li>
                <a href="/">Book a Flight</a>
              </li>
              <li>
                <a href="/">Cancel a Flight</a>
              </li>
            </ul>
          </li>
          <li>
            <a href="/">
              <ion-icon name="cash-sharp"></ion-icon>
              Pay Fees
            </a>
          </li>
          <li>
            <a href="/">
              <ion-icon name="timer-sharp"></ion-icon>
              Payment History
            </a>
          </li>
          <li>
            <a href="/">
              <ion-icon name="help-circle-sharp"></ion-icon>
              Help & Support
            </a>
          </li>
        </ul>
      </div>
    </div>
  );
};
