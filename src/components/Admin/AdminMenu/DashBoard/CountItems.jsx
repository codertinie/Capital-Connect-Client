import React from 'react'

const CountItems = ({students, instructors, bookings, schedules}) => {
  return (
    <div className='w-full gap-4 grid grid-cols-4 p-4  '>
        <div className='bg-blue-900'>
            <h1 className='p-8 text-center text-2xl text-white' >Students <span className='block'>{students.length}</span></h1>
        </div>
        <div className='bg-blue-800'>
            <h1 className='p-8 text-2xl text-center text-white'>Instructors <span className='block'>{instructors.length}</span></h1>
        </div>
        <div className='bg-blue-800'>
            <h1 className='p-8 text-2xl text-center text-white'>Bookings <span className='block'>{bookings.length}</span></h1>
        </div>
        <div className='bg-blue-800'>
            <h1 className='p-8 text-2xl text-center text-white'>Schedules <span className='block'>{schedules.length}</span></h1>
        </div>
        <div className='bg-gray-300 col-span-4 h-48'>
            <h1 className='p-8 text-2xl text-center text-white'>Total Conversion <span className='block'>{bookings.length}</span></h1>
        </div>
    </div>
  )
}

export default CountItems