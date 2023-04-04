import React from 'react'
import FlightSchedule from '../../../Students/Menu/FlightSchedule'
import InstructorNavBar from '../../InstructorNavBar'
import { InstructorSideBar } from '../../InstructorSideBar'

const InstructorSchedule = () => {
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
        <FlightSchedule />
        </div>
    </div>
  )
}

export default InstructorSchedule