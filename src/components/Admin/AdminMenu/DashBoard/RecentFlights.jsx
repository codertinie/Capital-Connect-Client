import React from 'react';

const RecentFlights = ({  recents }) => {
  return (
    <div className=' '>
      {/* <AddUsers/> */}
      <h1 className='text-white rounded-md bg-blue-400 my-4 mb-6 mx-2 shadow-lg text-center  p-2'>Top 20 Hot Flights</h1>
      <h1>Available: {recents.length}/20</h1>
      {recents.length === 0 ? (
        <p className=" p-4 text-red-500">No flights today</p>
      ) : (
        <table className='table-auto w-full '>
          <thead>
            <tr className='border-b border-black '>
              <th className='p-2 bg-gray-400'>Student</th>
              <th className='p-2 bg-gray-400'>Instructor</th>
              <th className='p-2 bg-blue-900 '>Date</th>
              <th className='p-2 bg-green-400'>Start</th>
              <th className='p-2 bg-red-300'>Stop</th>
            </tr>
          </thead>
          <tbody>
            {recents.map((item) => (
              <tr className='text-blue text-center' key={item.id}>
                <td className='p-2 border-b bg-gray-400'>{item.student}</td>
                <td className='p-2 border-b bg-gray-400 '>{item.instructor}</td>
                <td className='p-2 border-b bg-blue-900'>{item.date}</td>
                <td className='p-2 border-b bg-green-500'>{item.startTime}</td>
                <td className='p-2 border-b bg-red-300'>{item.stopTime}</td>

              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default RecentFlights;
