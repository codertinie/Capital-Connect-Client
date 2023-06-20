import React from "react";
import EditProfile from "../../../Profile/StudentProfileControl";
import StudentNavBar from "../../StudentNavBar";
import { StudentSideBar } from "../../StudentSideBar";

const StudentEditProfile = () => {
  return (
    <div>
      <StudentNavBar />
      <StudentSideBar />
      <div className="  transition-all">
      <div className="py-4 bg-blue-900">
          <h1 className=" text-white text-center text-2xl font-medium">
            Edit Profile
          </h1>
        </div>
        <div className="">
          <EditProfile />
        </div>
      </div>
    </div>
  );
};

export default StudentEditProfile;
