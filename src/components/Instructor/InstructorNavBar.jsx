import React, { useState } from "react";
import { Link } from "react-router-dom";
import InstructorToggles from "./InstructorToggles";

const InstructorNavBar = () => {
  const [isOpen, setIsOpen] = useState(false);
  // to access the user object in a different component
  const user = JSON.parse(localStorage.getItem('user'));

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  const handleLogout = () => {
    // Remove user's token from local storage
    localStorage.removeItem('jwt');
    //Remove userObject from local storage
    localStorage.removeItem('user')
    // Redirect to home page
    window.location.href = '/';
  };

  //return to login if user not found or not an instructor
  if (!user || user.type !== "Instructor") {
    window.location.href = "/";
    return null;
  }




  return (
    <div className="sticky top-0 left-0 z-50">
      <nav class="h-16 py-1 px-4 bg-white shadow-md left-0">
        <div class="flex items-center h-full gap-12">
          <InstructorToggles />
          <i class="bx bx-menu text-2xl cursor-pointer toggle-sidebar"></i>
          <a href="/instructordashboard" class="flex items-center gap-4">
            <img
              alt=""
              className=" h-10 "
              src="https://capitalconnectaviation.com/wp-content/uploads/2021/10/ccalogo-1024x304.png"
            />
            {/* <span class="text-2xl font-semibold">CAPITALCONNECT</span> */}
          </a>
          <form action="" class="flex-1 max-w-lg hidden md:block">
            <input
              type="search"
              placeholder="Search..."
              class="w-full py-2 px-4 rounded bg-gray-100 border border-gray-200 outline-none
                focus:ring-4 focus:ring-blue-100 focus:border-blue-600"
            />
          </form>
          <a
            href="a"
            class="ml-auto relative text-gray-500 hover:text-gray-800 hidden md:block"
          >
            <span
              class="absolute -top-1 w-2 h-2 rounded-full bg-blue-900 left-1/2
                 -translate-x-1/2"
            >
              <ion-icon name="mail-outline"></ion-icon>
            </span>
          </a>
          <a
            href="a"
            class="relative text-gray-500 hover:text-gray-800 ml-auto md:ml-0"
          >
            <span class="absolute -top-1 w-2 h-2 rounded-full bg-blue-900 left-1/2 -translate-x-1/2">
              <ion-icon name="notifications-outline"></ion-icon>
            </span>
          </a>
          <h1>
            <div className="relative">
              <button
                onClick={toggleMenu}
                className="inline-flex items-center justify-center w-full px-4 py-2 text-sm md:text-2xl font-medium text-black
         bg-white rounded-md
          focus:ring-offset-gray-900 focus:ring-white"
              >
                {user.username}
              </button>
              {isOpen && (
                <div className="absolute z-10 w-full mt-2 rounded-md shadow-lg">
                  <div className="py-1 bg-white rounded-md shadow-xs">
                    <Link
                      to="/instructordashboard"
                      className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 hover:text-gray-900"
                    >
                      <ion-icon name="grid-outline"></ion-icon>{" "}
                      <span className="inline-block">Dashboard</span>
                    </Link>
                    <Link
                      to="/"
                      className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 hover:text-gray-900"
                      onClick={handleLogout}
                    >
                      <ion-icon name="log-out-outline"></ion-icon>{" "}
                      <span className="inline-block">Logout</span>
                    </Link>
                  </div>
                </div>
              )}
            </div>
          </h1>
        </div>
      </nav>
    </div>
  );
};

export default InstructorNavBar;
