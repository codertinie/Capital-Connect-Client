import React from 'react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';

const StudentGraph = ({ todayCount, upcomingCount, allCount, completedCount }) => {
  const data = [
    { label: 'Today', count: todayCount },
    { label: 'Upcoming', count: upcomingCount },
    { label: 'Bookings', count: allCount },
    { label: 'Completed', count: completedCount },
  ];

  return (
   <div className='w-full  '>
     <ResponsiveContainer  width="100%" height={300}>
      <BarChart data={data}>
        <XAxis dataKey="label" />
        <YAxis domain={[0, 16]} />
        <Tooltip />
        <Bar dataKey="count" fill="#8884d8" />
      </BarChart>
    </ResponsiveContainer>
   </div>
  );
};

export default StudentGraph;