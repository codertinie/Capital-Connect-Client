import React, { useState } from "react";
import StudentNavBar from "../Students/StudentNavBar";
import { StudentSideBar } from "../Students/StudentSideBar";
import StudentImage from "./StudentImage";
import EditProfile from "./StudentPersonal";
import StudentSecurity from "./StudentSecurity";
const bookings = <EditProfile/>

const StudentProfileControl = () => {
  const [activeTab, setActiveTab] = useState("personalInfo");

  const handleTabClick = (tab) => {
    setActiveTab(tab);
  };

  return (
    <div>
      <StudentNavBar/>
      <StudentSideBar/>
    <div className="mt-4 p-4 bg-white pl-0 md:pl-72 ml-4 md:ml-0 shadow-lg">
      <div className="py-4">
        <h1 className=" text-blue-500 text-center text-2xl font-medium">
          Edit Profile
        </h1>
      </div>
      <div className="flex items-center justify-betwe gap-8 tab-indicator border-b border-gray-200">
        <span
          onClick={() => handleTabClick("personalInfo")}
          className={`${
            activeTab === "personalInfo" ? "active border-b-2 border-blue-500" : ""
          } cursor-pointer`}
        >
          Personal Information
        </span>
        <span
          onClick={() => handleTabClick("profilePicture")}
          className={`${
            activeTab === "profilePicture" ? "active border-b-2 border-blue-500" : ""
          } cursor-pointer`}
        >
          Profile Picture
        </span>
        <span
          onClick={() => handleTabClick("accountSecurity")}
          className={`${
            activeTab === "accountSecurity"
              ? "active border-b-2 border-blue-500"
              : ""
          } cursor-pointer`}
        >
          Account Security
        </span>
      </div>
      <div
        className={`tab-content mt-4 ${
          activeTab === "personalInfo" ? "" : "hidden"
        }`}
        id="personalInfo"
      >
        {/* <h2 className="text-2xl font-semibold">UpComing</h2>
        <p>You have no upcoming bookings.</p> */}
        <EditProfile/>
      </div>
      <div
        className={`tab-content mt-4 ${
          activeTab === "profilePicture" ? "" : "hidden"
        }`}
        id="profilePicture"
      >
        {/* <h2 className="text-2xl font-semibold">Cancelled</h2>
        <p>You have no events.</p> */}
        <StudentImage/>
      </div>
      <div
        className={`tab-content mt-4 ${
          activeTab === "accountSecurity" ? "" : "hidden"
        }`}
        id="accountSecurity"
      >
        {/* <h2 className="text-2xl font-semibold">Completed</h2>
        <p>You have no events.</p> */}
        <StudentSecurity/>
      </div>
       {/* <a href="bookingflight">
      <button className="border-2  border-blue-900 text-blue-500 hover:border-white hover:bg-blue-500 hover:text-white rounded py-2 px-4 mt-72">
        Book Practice Flight
      </button>
      </a>  */}
    </div>
    </div>
  );
};

export default StudentProfileControl;
