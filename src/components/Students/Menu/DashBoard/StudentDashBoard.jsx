import StudentNavBar from "../../StudentNavBar";
import { StudentSideBar } from "../../StudentSideBar";
import InstructorAssessment from "./StudentAssesment";
import StudentBookings from "./StudentBookings";
import StudentProfile from "./StudentProfile";

const StudentDashBoard = () => {
  return (
    <div>
      <StudentNavBar />
      <StudentSideBar />
      <div className="pl-0 md:pl-64  transition-all">
      <div className="py-4 bg-blue-900">
            <h1 className=" text-white text-center text-2xl font-medium">
              DashBoard
            </h1>
          </div>
        <div className="p-4 grid gap-4 bg-gray-50 grid-cols-1 md:grid-cols-2 ">

          <StudentProfile />
          <StudentBookings />
          <InstructorAssessment />
        </div>
      </div>
    </div>
  );
};

export default StudentDashBoard;
