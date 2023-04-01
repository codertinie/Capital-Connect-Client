import React, { useState } from "react";
import { Link } from "react-router-dom";

const ToggleButtons = () => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  return (
    <div className="relative md:hidden">
      <button
        onClick={toggleMenu}
        className="inline-flex items-center justify-center  text-4xl
         text-indigo-600  rounded-md hover:bg-gray-800 focus:ring-offset-gray-900 focus:ring-white"
      >
        <ion-icon name="menu-sharp"></ion-icon>
      </button>
      {isOpen && (
        <div className="absolute z-10 w-full  h-96  right-0 mt-2 rounded-md shadow-lg">
          <div className="py-1 p-64 items-end bg-blue-500 space-y-2  rounded-md text-2xl  ">
            <Link
              to="/register"
              className="inline-flex rounded text-gray-700 hover:bg-indigo-300 hover:text-gray-900"
            >
              Dashboard
            </Link>
            <Link
              to="/register"
              className="inline-flex rounded  text-gray-700 hover:bg-indigo-300 hover:text-gray-900"
            >
              Profile
            </Link>
            <Link
              to="/register"
              className=" inline-flex rounded text-gray-700 hover:bg-indigo-300 hover:text-gray-900"
            >
              Book a Practice Flight
            </Link>
            <Link
              to="/register"
              className="inline-flex rounded text-gray-700 hover:bg-indigo-300 hover:text-gray-900"
            >
              Pay Fees
            </Link>
            <Link
              to="/register"
              className="inline-flex rounded  text-gray-700 hover:bg-indigo-300 hover:text-gray-900"
            >
              Payment History
            </Link>
            <Link
              to="/register"
              className="inline-flex rounded text-gray-700 hover:bg-indigo-300 hover:text-gray-900"
            >
              Help & Support
            </Link>
          </div>
        </div>
      )}
    </div>
  );
};

export default ToggleButtons;
