import React, { useState } from "react";
import StudentNavBar from "../Students/StudentNavBar";
import { StudentSideBar } from "../Students/StudentSideBar";
// import StudentDescription from "./StudentDescription";
import StudentImage from "./StudentImage";
import EditProfile from "./StudentPersonal";
import StudentSecurity from "./StudentSecurity";


const StudentProfileControl = () => {
  const [activeTab, setActiveTab] = useState("personalInfo");

  const handleTabClick = (tab) => {
    setActiveTab(tab);
  };

  return (
    <div>
      <StudentNavBar/>
      <StudentSideBar/>
      <div className="py-4 mt-4 bg-blue-900">
          <h1 className=" text-white text-center text-2xl font-medium">
          Edit Profile
          </h1>
        </div>
    <div className="mt-8 p-4 bg-white pl-0 md:pl-72 ml-4 md:ml-0 shadow-lg">

      {/* <div className="py-4">



      </div> */}
      <div className="flex items-center justify-betwe gap-8 tab-indicator border-b border-gray-200">
        <span
          onClick={() => handleTabClick("personalInfo")}
          className={`${
            activeTab === "personalInfo" ? "active border rounded-sm p-2  border-blue-900" : ""
          } cursor-pointer`}
        >
          Personal Information
        </span>
        <span
          onClick={() => handleTabClick("profilePicture")}
          className={`${
            activeTab === "profilePicture" ? "active border-b-2 border rounded-sm p-2  border-blue-900" : ""
          } cursor-pointer`}
        >
          Profile Picture
        </span>
        {/* <span
          onClick={() => handleTabClick("studentDescription")}
          className={`${
            activeTab === "studentDescription" ? "active border-b-2 border rounded-sm p-2  border-blue-900" : ""
          } cursor-pointer`}
        >
          Student Description
        </span> */}
        <span
          onClick={() => handleTabClick("accountSecurity")}
          className={`${
            activeTab === "accountSecurity"
              ? "active border-b-2 border rounded-sm p-2  border-blue-900"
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
        <EditProfile/>
      </div>
      <div
        className={`tab-content mt-4 ${
          activeTab === "profilePicture" ? "" : "hidden"
        }`}
        id="profilePicture"
      >
        <StudentImage/>
      </div>
      {/* <div
        className={`tab-content mt-4 ${
          activeTab === "studentDescription" ? "" : "hidden"
        }`}
        id="studentDescription"
      >
        <StudentDescription  />
      </div> */}
      <div
        className={`tab-content mt-4 ${
          activeTab === "accountSecurity" ? "" : "hidden"
        }`}
        id="accountSecurity"
      >
        <StudentSecurity/>
      </div>
    </div>
    </div>
  );
};

export default StudentProfileControl;
