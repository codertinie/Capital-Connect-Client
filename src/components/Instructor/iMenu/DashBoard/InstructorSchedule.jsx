import React from 'react'
import InstructorNavBar from '../../InstructorNavBar'
import { InstructorSideBar } from '../../InstructorSideBar'
import MySchedules from './MySchedules'

const InstructorSchedule = () => {
  // to access the user object in a different component
  const user = JSON.parse(localStorage.getItem('user'));
  
  //return to login if user not found or not an instructor
  if (!user || user.type !== "Instructor") {
    window.location.href = "/";
    return null;
  }

  return (
    <div>
        <InstructorNavBar/>
        <InstructorSideBar/>
        <div className="py-4 bg-blue-900">
          <h1 className=" text-white text-center text-2xl font-medium">
            Flight Schedule
          </h1>
        </div>
        <div className='pl-0 md:pl-96'>
        <MySchedules />
        </div>
    </div>
  )
}

export default InstructorSchedule