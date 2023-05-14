import React from "react";
// import BookingFlight from "../Booking/BookingFlight";
import StudentAssesment from "../Booking/StudentAssesment";

const StudentProfile = () => {
  // to access the user object in a different component
  const user = JSON.parse(localStorage.getItem('user'));

  //return to login if user not found or not a student
  if (!user || user.type !== "Student") {
    window.location.href = "/";
    return null;
  }

  return (
    <div className="">
      <div className="h-full gap-0  p-4 mb-4 md:mb-16 bg-white  mt-4 shadow-lg ">
      <div className="py-4">
        <h1 className=" text-blue-500 text-center text-2xl font-medium">
          Personal Information
        </h1>
      </div>
      <img
        src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT1n-NbIQ4c21T-zArgyHZR04jQSSInAtT1Og&usqp=CAU"
        className="w-28 h-28 object-cover rounded-full"
        alt=""
      />
      <div>
        <h2 className="text-2xl font-semibold mb-2">{user.username ? user.username.toUpperCase() : user.username}</h2>

        <span className="text-lg text-gray-500">{user.email}</span>
      </div>

      <p className="text-gray-500 text-xs md:text-sm mt-0 text-start mb-8 border-b border-gray-400  py-8">
        Welcome to your aviation student dashboard. Here you can view your
        progress, manage your bookings, and interact with your instructors to
        book practice flights. Please make sure your fees balance is up to date
        before booking any flights.
      </p>
      <a
        href="editstudentprofile"
        className="py-2   rounded bg-transparent border-2 border-blue-900
      flex items-center gap-2 text-black font-bold hover:border-blue-500 hover:text-lg ml-auto "
      >
        <ion-icon name="create-outline"></ion-icon>
        Edit Profile
      </a>

    </div>
    <StudentAssesment  />
    </div>
  );
};

export default StudentProfile;
