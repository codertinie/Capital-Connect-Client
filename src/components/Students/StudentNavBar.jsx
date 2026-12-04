import React, { useEffect, useState } from "react";
import { authenticatedFetch } from "../../api";
import ToggleButtons from "./ToggleButtons";
import { Link } from "react-router-dom";

const StudentNavBar = () => {
  const [schedules, setSchedules] = useState([]);
  const [isOpen, setIsOpen] = useState(false);
  const [showNotification, setShowNotification] = useState(false);

  // to access the user object in a different component
  const user = JSON.parse(localStorage.getItem("user"));
  // console.log(user);

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  const toggleNotification = () => {
    setShowNotification(!showNotification);
  };

  const handleLogout = () => {
    // Remove user's token from local storage
    localStorage.removeItem("jwt");
    // Remove userObject from local storage
    localStorage.removeItem("user");
    // Redirect to home page
    window.location.href = "/";
  };

  useEffect(() => {
    // Return to login if user not found or not a student
    if (!user || user.type !== "Student") {
      window.location.href = "/";
      return null;
    }

    // Fetch flight schedules
    authenticatedFetch(
      `/flights_schedules?student_id=${user.id}`
    )
      .then((response) => response.json())
      .then((data) => setSchedules(data))
      .catch((error) => console.error(error));
  }, [user]);

  // Filter schedules for today's date
  const getSchedulesForToday = (studentId) => {
    const currentDate = new Date();
    return schedules.filter((schedule) => {
      const scheduleDate = new Date(schedule.date);
      return (
        scheduleDate.getDate() === currentDate.getDate() &&
        scheduleDate.getMonth() === currentDate.getMonth() &&
        scheduleDate.getFullYear() === currentDate.getFullYear() &&
        schedule.student.id === studentId
      );
    });
  };
  const today = getSchedulesForToday(user.id);

  // Filter schedules for the current week
  const getSchedulesForCurrentWeek = (studentId) => {
    const currentDate = new Date();
    const currentWeekStart = new Date(
      currentDate.getFullYear(),
      currentDate.getMonth(),
      currentDate.getDate() - currentDate.getDay()
    );
    const currentWeekEnd = new Date(
      currentDate.getFullYear(),
      currentDate.getMonth(),
      currentDate.getDate() + (6 - currentDate.getDay())
    );
    return schedules.filter((schedule) => {
      const scheduleDate = new Date(schedule.date);
      return (
        scheduleDate >= currentWeekStart &&
        scheduleDate <= currentWeekEnd &&
        schedule.student &&
        schedule.student.id === studentId
      );
    });
  };
  const weekly = getSchedulesForCurrentWeek(user.id);

  // Filter schedules complete for the current month
  const getSchedulesCompleteMonthly = (studentId) => {
    const currentDate = new Date();
    const currentMonth = currentDate.getMonth() + 1;
    const currentYear = currentDate.getFullYear();
    const currentDay = currentDate.getDate();
    return schedules.filter((schedule) => {
      const scheduleDate = new Date(schedule.date);
      return (
        scheduleDate.getMonth() + 1 === currentMonth &&
        scheduleDate.getFullYear() === currentYear &&
        scheduleDate.getDate() < currentDay &&
        schedule.student.id === studentId
      );
    });
  };
  const completed = getSchedulesCompleteMonthly(user.id);

  return (
    <div className="sticky top-0 left-0 z-50">
      <nav className="h-16 py-1 px-4 bg-white shadow-md left-0">
        <div className="flex items-center h-full gap-12">
          <ToggleButtons />
          <i className="bx bx-menu text-2xl cursor-pointer toggle-sidebar"></i>
          <a href="/studentdashboard" className="flex items-center gap-4">
            <img
              alt=""
              className="h-10"
              src="https://capitalconnectaviation.com/wp-content/uploads/2021/10/ccalogo-1024x304.png"
            />
          </a>
          <form action="" className="flex-1 max-w-lg hidden md:block">
            <input
              type="search"
              placeholder="Search..."
              className="w-full py-2 px-4 rounded bg-gray-100 border border-gray-200 outline-none focus:ring-4 focus:ring-blue-100 focus:border-blue-600"
            />
          </form>
          <a
            href=""
            className="ml-auto relative text-gray-500 hover:text-gray-800 hidden md:block"
          >
            <span className="absolute -top-1 w-2 h-2 rounded-full bg-transparent  left-1/2 -translate-x-1/2">
              <ion-icon name="mail-outline"></ion-icon>
            </span>
          </a>
          <button
            type="button"
            className="relative text-gray-500 hover:text-gray-800 ml-auto md:ml-0"
            onClick={toggleNotification}
          >
            <span
              className={`absolute -top-1 w-2 h-2 rounded-full ${
                today.length > 0 > 0 ? "bg-blue-900" : ""
              } left-1/2 -translate-x-1/2`}
            >
              <ion-icon name="notifications-outline"></ion-icon>
            </span>
            {showNotification && (
              <div className="fixed z-10 right-2 w-48 mt-4 rounded-md shadow-lg">
                <div className="py-1 bg-blue-200 rounded-md shadow-xs">
                  {today.length > 0 ? (
                    <a
                      href="instructordashboard"
                      className="block px-4 py-2 text-sm text-gray-700  hover:bg-gray-300 hover:text-gray-900"
                    >
                      <h1 className="bg-green-400">
                        You have {today.length} Flight(s) today
                      </h1>
                    </a>
                  ) : (
                    <p className="block px-4 py-2 text-sm pt-4 bg-red-500 text-gray-700 hover:bg-gray-100 hover:text-gray-900">
                      No notification
                    </p>
                  )}
                  {weekly.length > 0 ? (
                    <a
                      href="#"
                      className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 hover:text-gray-900"
                    >
                      {/* <h1>You have {weekly.length} Flight(s) this week</h1> */}
                    </a>
                  ) : (
                    <p className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 hover:text-gray-900">
                      {/* No notification */}
                    </p>
                  )}
                </div>
              </div>
            )}
          </button>

          <h1>
            <div className="relative">
              <button
                onClick={toggleMenu}
                className="inline-flex items-center justify-center w-full px-4 py-2 text-sm md:text-2xl font-medium text-black bg-white rounded-md focus:ring-offset-gray-900 focus:ring-white"
              >
                {user.username}
              </button>
              {isOpen && (
                <div className="fixed right-2 z-10 w-32 mt-2 rounded-md shadow-lg">
                  <div className="py-1 bg-white rounded-md shadow-xs">
                    <Link
                      to="/studentdashboard"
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

export default StudentNavBar;
