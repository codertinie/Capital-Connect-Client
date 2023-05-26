import React from 'react';

const RecentFlights = ({ todays, recents }) => {
  return (
    <div className=' '>
      {/* <AddUsers/> */}
      <h1 className='text-white bg-blue-400 m-4  p-2'>Top 20 Incoming Flights</h1>
      {recents.length === 0 ? (
        <p className=" p-4 text-red-500">No flights today</p>
      ) : (
        <table className='table-auto w-full '>
          <thead>
            <tr className='border-b border-black'>
              <th className='p-2'>Student</th>
              <th className='p-2'>Instructor</th>
              <th className='p-2 bg-blue-900 '>Date</th>
              <th className='p-2 bg-green-400'>Start</th>
              <th className='p-2 bg-red-300'>Stop</th>
            </tr>
          </thead>
          <tbody>
            {recents.map((item) => (
              <tr className='text-blue text-center' key={item.id}>
                <td className='p-2 border-b'>{item.student}</td>
                <td className='p-2 border-b '>{item.instructor}</td>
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
