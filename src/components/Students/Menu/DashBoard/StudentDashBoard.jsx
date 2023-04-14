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
        <div className="p-4  flex gap-4 bg-gray-50 justify-items-center flex-col  md:flex-row   ">
          <div className="w-full md:w-1/2 mt-4">
          <StudentProfile />
          </div>
          <div className="w-full md:w-3/4 mt-4">
          <StudentBookings />
          </div>
          <div className="w-full md:w-1/2 mt-8 ">
          <InstructorAssessment />
          </div>
        </div>
      </div>
    </div>
  );
};

export default StudentDashBoard;
