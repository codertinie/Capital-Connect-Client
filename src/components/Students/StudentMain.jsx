import React from 'react';
import BookFlight from "./Menu/BookFlight";
import StudentDashBoard from "./Menu/DashBoard/StudentDashBoard";
import FlightSummary from "./Menu/FlightList";

const StudentMain = ({ showBookFlight }) => {
  return (
    <div>
      <StudentDashBoard />
      {showBookFlight ? <BookFlight /> : <FlightSummary />}
    </div>
  );
};

export default StudentMain;
