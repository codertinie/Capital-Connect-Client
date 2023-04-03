import InstructorAssessment from "./StudentAssesment";
import StudentBookings from "./StudentBookings";
import StudentProfile from "./StudentProfile";


const StudentMain = () => {


  return (
    <div className="pl-0 md:pl-64  transition-all">
      <div className="p-4 grid gap-4 bg-gray-50 grid-cols-1 md:grid-cols-2 ">
        <StudentProfile  />
        <StudentBookings  />
        <InstructorAssessment />

      </div>
    </div>
  );
};

export default StudentMain;
