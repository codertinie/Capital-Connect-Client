import React from "react";
import InstructorProfileControl from "../../../Profile/InstructorProfileControl";
// import EditProfile from "../../../Profile/EditProfile";
import InstructorNavBar from "../../InstructorNavBar";
import { InstructorSideBar } from "../../InstructorSideBar";

const InstructorEditProfile = () => {
  return (
    <div>
      <InstructorNavBar />
      <InstructorSideBar />
      <div className="  transition-all">
      <div className="py-4 bg-blue-900">
          <h1 className=" text-white text-center text-2xl font-medium">
            Edit Profile
          </h1>
        </div>
        <div className="ml-0 md:ml-32 gap-4 ">
          <InstructorProfileControl    />
        </div>
      </div>
    </div>
  );
};

export default InstructorEditProfile;
