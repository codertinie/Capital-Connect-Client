import React from 'react'
import StudentNavBar from '../../StudentNavBar'
import { StudentSideBar } from '../../StudentSideBar'

const StudentHelp = () => {
  return (
    <div>
        <StudentNavBar/>
        <StudentSideBar />
        <div className="py-4 bg-blue-900">
          <h1 className=" text-white text-center text-2xl font-medium">
            Help & Support
          </h1>
        </div>
    </div>
  )
}

export default StudentHelp