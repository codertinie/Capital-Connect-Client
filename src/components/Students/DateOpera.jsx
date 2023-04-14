import React, { useState } from 'react';
import DatePicker from 'react-date-picker';

const DateInput = () => {
  const [date, setDate] = useState(new Date());

  const handleDateChange = (newDate) => {
    setDate(newDate);
  };

  const formattedDate = date.toLocaleDateString('en-US', {
    month: 'long',
    day: 'numeric',
    year: 'numeric'
  });

  return (
    <div className="mb-4">
      <label htmlFor="date" className="block font-medium mb-2">Date</label>
      <div className="flex items-center">
        <DatePicker
          onChange={handleDateChange}
          value={date}
          className="w-0 h-0 opacity-0"
        />
        <div className="flex items-center border-gray-300 rounded-md py-2 px-3">
          <div className="mr-2">
            <label htmlFor="day" className="block text-sm font-medium">Day</label>
            <input type="text" id="day" className="w-12 border-gray-300 rounded-md py-1 px-2" value={date.getDate()} onChange={() => {}} />
          </div>
          <div className="mr-2">
            <label htmlFor="month" className="block text-sm font-medium">Month</label>
            <input type="text" id="month" className="w-20 border-gray-300 rounded-md py-1 px-2" value={date.toLocaleString('default', { month: 'long' })} onChange={() => {}} />
          </div>
          <div>
            <label htmlFor="year" className="block text-sm font-medium">Year</label>
            <input type="text" id="year" className="w-16 border-gray-300 rounded-md py-1 px-2" value={date.getFullYear()} onChange={() => {}} />
          </div>
        </div>
        <div className="ml-4">{formattedDate}</div>
      </div>
    </div>
  );
};

export default DateInput;
