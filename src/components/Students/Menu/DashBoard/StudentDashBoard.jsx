import StudentNavBar from "../../StudentNavBar";
import { StudentSideBar } from "../../StudentSideBar";
import InstructorAssessment from "./StudentAssesment";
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
    <div className="h-auto">
      <StudentNavBar />
      <StudentSideBar />
      <div className="pl-0 md:pl-64  transition-all">
        <div className="py-4 bg-blue-900">
          <h1 className=" text-white text-center text-2xl font-medium">
            DashBoard
          </h1>
        </div>
        <div className="p-4     gap-4 bg-gray-50 grid md:grid-cols-1 lg:grid-cols-2 xl:grid-cols-3  ">
          <div className="w-full mt-4">
            <StudentProfile />
          </div>
          <div className="w-full mt-4">
            <StudentBookings />
          </div>
          <div className="w-full  mt-8   ">
            <InstructorAssessment />
          </div>
        </div>
      </div>
    </div>
  );
};

export default StudentDashBoard;
