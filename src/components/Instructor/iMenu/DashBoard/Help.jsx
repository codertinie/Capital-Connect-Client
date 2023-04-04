import React from 'react'
import InstructorNavBar from '../../InstructorNavBar'
import { InstructorSideBar } from '../../InstructorSideBar'

const Help = () => {
  return (
    <div>
        <InstructorNavBar/>
        <InstructorSideBar />
        <div className="py-4 bg-blue-900">
          <h1 className=" text-white text-center text-2xl font-medium">
            Help & Support
          </h1>
        </div>
    </div>
  )
}

export default Help