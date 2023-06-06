import BackTop from "../../../Admin/BackTop";
import StudentNavBar from "../../StudentNavBar";
import { StudentSideBar } from "../../StudentSideBar";
import StudentAssesment from "../Booking/StudentAssesment";
import StudentBookings from "./StudentBookings";
import StudentProfile from "./StudentProfile";

const StudentDashBoard = () => {
  // to access the user object in a different component
  const user = JSON.parse(localStorage.getItem("user"));
  // console.log(user)

  //return to login if user not found or not a student
  if (!user || user.type !== "Student") {
    window.location.href = "/";
    return null;
  }

  return (
    <div className="">
      <StudentNavBar />
      <StudentSideBar />
      <div className="pl-0 md:pl-64   transition-all">
        <div className="py-4 bg-blue-900 ">
          <h1 className=" text-white text-center text-2xl font-medium">
            DashBoard
          </h1>
        </div>
        <div className="lg:flex md:space-x-4">
        <div className="lg:w-1/2">
         <StudentProfile />
        </div>
        <StudentAssesment/>
      </div>
        <StudentBookings />

      </div>
      <BackTop/>
    </div>
  );
};

export default StudentDashBoard;
