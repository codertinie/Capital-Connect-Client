import React from 'react'
// import InstructorNavBar from './InstructorNavBar'
import { InstructorSideBar } from './InstructorSideBar'
import InstructorMain from './InstructorMain'

const Instructor = () => {
  return (
    <div>
      {/* <InstructorNavBar /> */}
      <InstructorSideBar />
      <InstructorMain />
    </div>
  )
}

export default Instructor