import React from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer } from 'recharts';

const PieFirst = ({ todays, weekly, monthly }) => {
  const data = [
    { label: 'Today', count: todays.length },
    { label: 'Week', count: weekly.length },
    { label: 'Month', count: monthly.length },
  ];

  const COLORS = ['#00B300', '#FFC107', '#FF0000']; // Green, Yellow, Red

  const calculatePercentage = (value, total) => {
    return ((value / total) * 100).toFixed(2);
  };

  const renderLabel = ({ cx, cy, midAngle, percent }) => {
    const RADIAN = Math.PI / 180;
    const radius = 100;
    const x = cx + radius * Math.cos(-midAngle * RADIAN);
    const y = cy + radius * Math.sin(-midAngle * RADIAN);

    return (
      <text x={x} y={y} fill="#000" textAnchor="middle" dominantBaseline="central">
        {`${(percent * 100).toFixed(0)}%`}
      </text>
    );
  };

  return (
    <div className="w-1/2  m-2 hover:rounded-md hover:shadow-2xl hover:m-3      ">
      <ResponsiveContainer width="100%" height={220}>
        <PieChart>
          <Pie
            data={data}
            dataKey="count"
            cx="50%"
            cy="50%"
            innerRadius={60}
            outerRadius={100}
            labelLine={false}
            label={renderLabel}
          >
            {data.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
            ))}
          </Pie>
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
};

export default PieFirst;
