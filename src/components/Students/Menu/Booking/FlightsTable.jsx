import React, { useState, useEffect } from 'react';
import MUIDataTable from 'mui-datatables';
import StudentNavBar from '../../StudentNavBar';
import { StudentSideBar } from '../../StudentSideBar';
import BackTop from '../../../Admin/BackTop';

const FlightsTable = () => {
  // to access the user object in a different component
  const user = JSON.parse(localStorage.getItem('user'));

  const [schedules, setSchedules] = useState([]);

//   useEffect(() => {
//     fetch(`https://cc-api-ku90.onrender.com/bookings?student_id=${user.id}`)
//       .then((response) => response.json())
//       .then((data) => setBookings(data))
//       .catch((error) => console.error(error));
//   }, []);

  const columns = [
    {
      name: 'date',
      label: 'Date',
      options: {
        filter: true,
        sort: true,
      },
    },
    {
      name: 'studentName',
      label: 'Student',
      options: {
        filter: false,
        sort: true,
      },
    },
    {
      name: 'aircraft',
      label: 'Aircraft',
      options: {
        filter: true,
        sort: true,
      },
    },
    {
      name: 'instructor',
      label: 'Instructor',
      options: {
        filter: true,
        sort: true,
      },
    },
    {
      name: 'destination',
      label: 'Destination',
      options: {
        filter: true,
        sort: true,
      },
    },
    {
      name: 'duration',
      label: 'Duration',
      options: {
        filter: true,
        sort: true,
      },
    },
    {
      name: 'start',
      label: 'Start',
      options: {
        filter: true,
        sort: true,
      },
    },
    {
      name: 'stop',
      label: 'Stop',
      options: {
        filter: true,
        sort: true,
      },
    },
  ];

  const options = {
    filterType: 'checkbox',
    responsive: 'standard',
    selectableRows: false,
    rowsPerPageOptions: [5, 10, 15],
    downloadOptions: {
      filename: 'bookings.csv',
    },
    viewColumns: true,
    pagination: true,
    textLabels: {
      //...
    },
    headCells: [
      //...
    ],
    cellStyle: {
      //...
    },
    cellClassName: 'p-2',
  };

  // Generate an array of 12 tables, one for each month

  const monthNames = [
    'January',
    'February',
    'March',
    'April',
    'May',
    'June',
    'July',
    'August',
    'September',
    'October',
    'November',
    'December',
  ];
  useEffect(() => {
    fetch(`https://cc-api-ku90.onrender.com/flights_schedules?student_id=${user.id}`)
      .then((response) => response.json())
      .then((data) => setSchedules(data))
      .catch((error) => console.error(error));
  }, [user.id]);
  // console.log(schedules)




  const tables = [];
  for (let i = 0; i < 12; i++) {
    const monthName = monthNames[i];
    const filteredSchedules = schedules.filter(
      (schedule) => new Date(schedule.date).getMonth() === i
    );

    const data = filteredSchedules
    .filter((schedule) => schedule.student.id === user.id)
    .map((schedule) => {
      const startTime = new Date(schedule.start_time);
      const stopTime = new Date(schedule.stop_time);

      startTime.setHours(startTime.getHours() - 3);
      stopTime.setHours(stopTime.getHours() - 3);

      const timeOptions = { hour: 'numeric', minute: 'numeric' };

      return {
        date: schedule.date,
        studentName: `${schedule.student.first_name} ${schedule.student.last_name}`,
        aircraft: schedule.aircraft,
        start: startTime.toLocaleTimeString(undefined, timeOptions),
        stop: stopTime.toLocaleTimeString(undefined, timeOptions),
        instructor: `${schedule.instructor.first_name} ${schedule.instructor.last_name}`,
        destination: schedule.destination,
        duration: schedule.duration,
      };
    });


    tables.push(
      <div className='lg:flex py-8 border-b' key={monthName}>
        {/* <h2>Bookings - Month {monthName}</h2> */}
        <MUIDataTable
          title={monthName}
          data={data}
          columns={columns}
          options={options}
          className="!important lg:w-3/4 lg:mr-8"
        />
        <div className='space-y-8'>
        <h1 className='border-black border-b '>{monthName}</h1>
            <div className=' text-white mx-32 lg:mx-0 text-center font-bold text-lg px-4 bg-black rounded-full  '>

                All Flights <span className='block border-t border-white'>{data.length}</span>
            </div>
        </div>
      </div>
    );
  }

  return (
    <div>
      <StudentNavBar />
      <StudentSideBar />
      <div className="md:pl-72">

        {tables}</div>
        <BackTop/>
    </div>
  );
};

export default FlightsTable