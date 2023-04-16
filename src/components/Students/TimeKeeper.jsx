import React, { useState, useEffect } from 'react';
import moment from 'moment';

const TimeKeeper = () => {
  const [time, setTime] = useState(moment().format('hh:mm:ss A'));
  const [date, setDate] = useState(moment().format('dddd, MMMM Do YYYY'));

  useEffect(() => {
    const interval = setInterval(() => {
      setTime(moment().format('hh:mm:ss A'));
      setDate(moment().format('dddd, MMMM Do YYYY'));
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="flex flex-col items-center justify-center">
        <div className="text-xs font-extralight ">{date}</div>
      <div className="text-xs text-red-600  font-serif ">{time}</div>

    </div>
  );
};

export default TimeKeeper;
