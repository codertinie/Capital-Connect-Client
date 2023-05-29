import React from 'react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';

const GraphFirst = ({ todays, weekly, monthly}) => {
  const data = [
    { label: 'Today', count: todays.length },
    { label: 'Week', count: weekly.length },
    { label: 'Month', count: monthly.length },
  ];

  return (
   <div className='w-full flex   '>
    <div className='m-2  h-20'>
    <div className='bg-indigo-500 flex items-end p-2    w-10 h-4'></div>
    <h1 className='text-gray-400'>Flights</h1>
    </div>
     <ResponsiveContainer  width="100%" height={300}>
      <BarChart data={data}>
        <XAxis dataKey="label" />
        <YAxis domain={[0, 1200]} />
        <Tooltip />
        <Bar dataKey="count" fill="#8884d8" />
      </BarChart>
    </ResponsiveContainer>
   </div>
  );
};

export default GraphFirst;