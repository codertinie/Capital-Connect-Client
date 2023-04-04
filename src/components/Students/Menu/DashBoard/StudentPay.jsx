import React from 'react'
import StudentNavBar from '../../StudentNavBar'
import { StudentSideBar } from '../../StudentSideBar'

const StudentPay = () => {
  return (
    <div>
        <StudentNavBar/>
        <StudentSideBar />
        <div className="py-4 bg-blue-900">
          <h1 className=" text-white text-center text-2xl font-medium">
            Payment Details
          </h1>
        </div>
    </div>
  )
}

export default StudentPay