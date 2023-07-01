import React from 'react'
import StudentNavBar from '../../Students/StudentNavBar'
import { StudentSideBar } from '../../Students/StudentSideBar'
import SupportEngine from './SupportEngine'

const SupportPage = () => {
  return (
    <div>
      {/* <StudentNavBar/> */}
      <StudentSideBar/>
      <div className='pl-64 bg-gray-300 '>

        <div className="py-4 bg-blue-900 ">
          <h1 className=" text-white text-center text-2xl font-medium">
            Support Page
          </h1>
        </div>
        <SupportEngine/>

    </div>

    </div>

  )
}

export default SupportPage