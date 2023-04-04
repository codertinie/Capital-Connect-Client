import React from 'react';
import FlightSummary from './iMenu/DashBoard/FlightSummary';
import InstructorDashBoard from "./iMenu/DashBoard/InstructorDashBoard";


const StudentMain = ({ showFlightSummary }) => {
  return (
    <div>
      <InstructorDashBoard />
      {showFlightSummary ? <FlightSummary  /> : null }
    </div>
  );
};

export default StudentMain;
