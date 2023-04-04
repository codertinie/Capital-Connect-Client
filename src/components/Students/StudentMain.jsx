import React from 'react';
import StudentDashBoard from "./Menu/DashBoard/StudentDashBoard";
import StudentEditProfile from './Menu/EditProfile/StudentEditProfile';

const StudentMain = ({ showStudentEditProfile }) => {
  return (
    <div>
      <StudentDashBoard />
      {/* {showStudentEditProfile ? <StudentEditProfile /> : <StudentEditProfile />} */}

    </div>
  );
};

export default StudentMain;
