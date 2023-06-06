import { Schedule } from '@mui/icons-material'
import React from 'react'
import AddUsers from './AddUsers'
import recentFlights from './RecentFlights'
import RecentFlights from './RecentFlights'
import GraphFirst from './GrapghFirst'
import PieFirst from './PieFirst'

const CountItems = ({ students, instructors, bookings, schedules, todays, recents, weekly, monthly }) => {
  return (
    <div className='w-full gap-4 grid grid-cols-4 p-4'>

      {/* Students */}
      <div className='bg-blue-400 border rounded-md'>
        <h1 className='p-4 text-center text-xs text-white'>
          <span className='rounded-full block text-4xl '><ion-icon name="person-outline"></ion-icon></span>
          Students
          <span className='block font-bold text-3xl'>{students.length}</span>
        </h1>
      </div>

      {/* Instructors */}
      <div className='bg-blue-400 rounded-md'>
        <h1 className='p-4 text-xs text-center text-white'>
          <span className='rounded-full block text-4xl '><ion-icon name="phone-landscape-outline"></ion-icon></span>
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
      <div className='bg-blue-400 rounded-md '>
        <h1 className='p-4 text-center text-xs text-white'>
          <span className='rounded-full block text-4xl '><ion-icon name="calendar-outline"></ion-icon></span>
          Schedules
          <span className='block font-bold text-3xl'>{schedules.length}</span>
        </h1>
      </div>

      {/* Todays */}
      <div className='bg-gray-300 rounded-md  col-span-2 sticky top-32 '>
        <RecentFlights
        todays={todays}
        recents={recents}
        />
        <div className='border-t mt-4'>
        <AddUsers/>
      </div>
      </div>

      <div className='bg-gray-300 rounded-md    col-span-2 h-full'>
        <h1 className='text-white bg-blue-400 my-4 mx-2 text-center rounded-md shadow-lg  p-2'>1200 Flights Monthly</h1>
        <div className='flex mb-4 border-b '>
          <div className='bg-green-400 m-2 rounded-md p-2 text-sm text-center text-white'>Today Flights <span className='block font-bold text-2xl'>{todays.length}</span></div>
          <div className='bg-yellow-400 p-2 m-2 rounded-md text-sm text-center text-white'>This Week <span className='block font-bold text-2xl'>{weekly.length}</span></div>
          <div className='bg-red-400 p-2 m-2 rounded-md text-sm text-center text-white'>This Month <span className='block font-bold text-2xl'>{monthly.length}</span></div>
        <PieFirst
         todays={todays}
         weekly={weekly}
         monthly={monthly}
        />
        </div>
        <div className='bg-black'>
        <GraphFirst
         todays={todays}
         weekly={weekly}
         monthly={monthly}
        />
      </div>


      </div>

    </div>
  )
}

export default CountItems
