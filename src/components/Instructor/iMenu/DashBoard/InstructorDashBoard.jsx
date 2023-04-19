import InstructorNavBar from "../../InstructorNavBar";
import { InstructorSideBar } from "../../InstructorSideBar";
import InstructorAssessment from "./InstructorAssement";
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
    <div>
      <InstructorNavBar />
      <InstructorSideBar/>
      <div className="pl-0 md:pl-64  transition-all">
      <div className="py-4 bg-blue-900">
            <h1 className=" text-white  text-center text-2xl font-medium">
              DashBoard
            </h1>
          </div>
        <div className="p-4 grid gap-4 bg-gray-50 grid-cols-1 md:grid-cols-2 ">

          <InstructorProfile />
          <InstructorAssessment   />
        </div>
      </div>
    </div>
  );
};

export default InstructorDashBoard;
