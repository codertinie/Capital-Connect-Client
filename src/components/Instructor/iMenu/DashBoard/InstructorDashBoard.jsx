import InstructorNavBar from "../../InstructorNavBar";
import { InstructorSideBar } from "../../InstructorSideBar";
import GeneralAssesment from "../bookings-schedules/GeneralAssesment";
import SchedulesControl from "./SchedulesControl";
import InstructorProfile from "./InstructorProfile";
// import InstructorAssessment from "./InstructorAssesment";


const InstructorDashBoard = () => {
  // to access the user object in a different component
  const user = JSON.parse(localStorage.getItem('user'));

  //return to login if user not found or not an instructor
  if (!user || user.type !== "Instructor") {
    window.location.href = "/";
    return null;
  }

  return (
    <div className=" ">
      <InstructorNavBar />
      <InstructorSideBar/>
      <div className="pl-0 md:pl-64  ">
        <div className="py-4 bg-blue-900 ">
          <h1 className=" text-white   text-center text-2xl font-medium">
            DashBoard
          </h1>
        </div>
      <div className="md:flex md:space-x-24">
        <div className="md:w-1/2">
         <InstructorProfile />
        </div>
        <GeneralAssesment/>
      </div>
        <SchedulesControl />
      </div>
    </div>
  );
};

export default InstructorDashBoard;
