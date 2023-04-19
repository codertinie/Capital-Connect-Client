import React from "react";

const InstructorProfile = () => {

  // to access the user object in a different component
  const user = JSON.parse(localStorage.getItem('user'));
  const fullName = `${user.first_name} ${user.last_name}`;

  //return to login if user not found or not an instructor
  if (!user || user.type !== "Instructor") {
    window.location.href = "/";
    return null;
  }


  return (
    <div className="  gap-0 bg-white p-4  mt-4 shadow-lg">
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
        <h2 className="text-2xl font-semibold mb-2">{fullName}</h2>
        <span className="text-lg text-gray-500">{user.email}</span>
      </div>
      <a
        href="editinstructorprofile"
        className="py-2   rounded bg-transparent border-2 border-blue-900
      flex items-center gap-2 text-black font-bold hover:border-blue-500 ml-auto "
      >
        <i className="bx bx-edit-alt"></i>
        Edit Profile
      </a>
      <p className="text-gray-500 text-lg mt-4 mb-8">
        Welcome to your aviation instructor dashboard. Here you can view your
        flight schedule, manage your bookings, and interact with your students to
        assess their perfomance.
      </p>
    </div>
  );
};

export default InstructorProfile;
