import React from 'react'

const CountUsers = ({students, instructors}) => {
  return (
    <div className='flex space-x-16'>
        <div className='bg-blue-900'>
            <h1 className='p-8 text-center text-2xl text-white' >Students <span className='block'>{students.length}</span></h1>
        </div>
        <div className='bg-green-800'>
            <h1 className='p-8 text-2xl text-center text-white'>Instructors <span className='block'>{instructors.length}</span></h1>
        </div>
    </div>
  )
}

export default CountUsers