import React from 'react';

const recentFlights = ({ todays, recents }) => {
  return (
    <div className=' '>
      {/* <AddUsers/> */}
      <h1 className='text-white bg-blue-400 m-4  p-2'>Recent Flights: {recents.length}</h1>
      {recents.length === 0 ? (
        <p className="text-red-500">No flights today</p>
      ) : (
        <table className='table-auto w-full '>
          <thead>
            <tr className='border-b border-black'>
              <th className='p-2'>Student</th>
              <th className='p-2'>Instructor</th>
              <th className='p-2'>Start</th>
              <th className='p-2'>Stop</th>
            </tr>
          </thead>
          <tbody>
            {recents.map((item) => (
              <tr className='text-blue text-center' key={item.id}>
                <td className='p-2 border-b'>{item.student}</td>
                <td className='p-2 border-b '>{item.instructor}</td>
                <td className='p-2 border-b'>{item.startTime}</td>
                <td className='p-2 border-b'>{item.stopTime}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default recentFlights;
