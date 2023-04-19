import React from 'react'
// import InstructorNavBar from './InstructorNavBar'
import { InstructorSideBar } from './InstructorSideBar'
import InstructorMain from './InstructorMain'

const Instructor = () => {
  // to access the user object in a different component
  const user = JSON.parse(localStorage.getItem('user'));
  
  //return to login if user not found or not an instructor
  if (!user || user.type !== "Instructor") {
    window.location.href = "/";
    return null;
  }
  
  return (
    <div>
      {/* <InstructorNavBar /> */}
      <InstructorSideBar />
      <InstructorMain />
    </div>
  )
}

export default Instructor