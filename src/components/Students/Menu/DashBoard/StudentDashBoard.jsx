import StudentNavBar from "../../StudentNavBar";
import { StudentSideBar } from "../../StudentSideBar";
import UpcomingBook from "../Booking/UpcomingBook";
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
        <div className="p-4     ">

            <StudentProfile />


            <StudentBookings />



        </div>
      </div>
    </div>
  );
};

export default StudentDashBoard;
