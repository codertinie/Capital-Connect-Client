import { Schedule } from '@mui/icons-material'
import React from 'react'
import AddUsers from './AddUsers'
import AllToday from './AllToday'

const CountItems = ({ students, instructors, bookings, schedules, todays, recents, weekly, monthly }) => {
  return (
    <div className='w-full gap-4 grid grid-cols-4 p-4'>

      {/* Students */}
      <div className='bg-blue-400 border rounded-md'>
        <h1 className='p-4 text-center text-xs text-white'>
          <span className='rounded-full block text-4xl '><ion-icon name="people-outline"></ion-icon></span>
          Students
          <span className='block font-bold text-3xl'>{students.length}</span>
        </h1>
      </div>

      {/* Instructors */}
      <div className='bg-blue-400 rounded-md'>
        <h1 className='p-4 text-xs text-center text-white'>
          <span className='rounded-full block text-4xl '><ion-icon name="people-outline"></ion-icon></span>
          Instructors
          <span className='block font-bold text-3xl'>{instructors.length}</span>
        </h1>
      </div>

      {/* Bookings */}
      <div className='bg-blue-400 rounded-md'>
        <h1 className='p-4 text-center text-xs text-white'>
          <span className='rounded-full block text-4xl '><ion-icon name="book-outline"></ion-icon></span>
          Bookings
          <span className='block font-bold text-3xl'>{bookings.length}</span>
        </h1>
      </div>

      {/* Schedules */}
      <div className='bg-blue-400 rounded-md'>
        <h1 className='p-4 text-center text-xs text-white'>
          <span className='rounded-full block text-4xl '><ion-icon name="calendar-outline"></ion-icon></span>
          Schedules
          <span className='block font-bold text-3xl'>{schedules.length}</span>
        </h1>
      </div>

      {/* Todays */}
      <div className='bg-gray-300 col-span-2 '>
        <AllToday
        todays={todays}
        recents={recents}

        />


      </div>

      <div className='bg-gray-300 col-span-2 flex h-48'>
        <div className='bg-green-400 m-8 rounded-md p-4 text-2xl text-center text-white'>Today Flights <span className='block'>{todays.length}</span></div>
        <div className='bg-yellow-400 p-4 m-8 rounded-md text-2xl text-center text-white'>This Week <span className='block'>{weekly.length}</span></div>
        <div className='bg-red-400 p-4 m-8 rounded-md text-2xl text-center text-white'>This Month <span className='block'>{monthly.length}</span></div>
      </div>
    </div>
  )
}

export default CountItems
