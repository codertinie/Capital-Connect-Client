import React, { useState, useEffect } from 'react';
import MUIDataTable from 'mui-datatables';
import StudentNavBar from '../../StudentNavBar';
import { StudentSideBar } from '../../StudentSideBar';

const BookingsTable = () => {
  const user = JSON.parse(localStorage.getItem('user'));
  const [bookings, setBookings] = useState([]);

  const columns = [
    // column definitions...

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
        name: 'destinationtype',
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
  ];

  const options = {
    // option configurations...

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
      body: {
        noMatch: 'Sorry, no matching records found',
        toolTip: 'Sort',
      },
      pagination: {
        next: 'Next Page',
        previous: 'Previous Page',
        rowsPerPage: 'Rows per page:',
        displayRows: 'of',
      },
      toolbar: {
        search: 'Search',
        downloadCsv: 'Download CSV',
        print: 'Print',
        viewColumns: 'View Columns',
        filterTable: 'Filter Table',
      },
      filter: {
        all: 'All',
        title: 'FILTERS',
        reset: 'RESET',
      },
      viewColumns: {
        title: 'Show Columns',
        titleAria: 'Show/Hide Table Columns',
      },
      selectedRows: {
        text: 'row(s) selected',
        delete: 'Delete',
        deleteAria: 'Delete Selected Rows',
      },
    },
    headCells: [
      {
        style: {
          fontSize: '14px',
          fontWeight: 'bold',
          backgroundColor: '#E5E7EB',
        },
        className: 'border-b-2 border-gray-300 p-2',
      },
    ],
    cellStyle: {
      fontSize: '12px',
    },
    cellClassName: 'p-2',
  };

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
    fetch(`https://cc-api-ku90.onrender.com/bookings?student_id=${user.id}`)
      .then((response) => response.json())
      .then((data) => setBookings(data))
      .catch((error) => console.error(error));
  }, [user.id]);

  const tables = monthNames.map((monthName, i) => {
    const filteredBookings = bookings.filter(
      (booking) => new Date(booking.date).getMonth() === i
    );

    const data = filteredBookings
      .filter((booking) => booking.student.id === user.id)
      .map((booking) => ({
        date: booking.date,
        studentName: `${booking.student.first_name} ${booking.student.last_name}`,
        aircraft: booking.aircraft,
        instructor: `${booking.instructor.first_name} ${booking.instructor.last_name}`,
        destinationtype: booking.destinationtype,
        duration: booking.duration,
      }));

    const countInstructors = filteredBookings.reduce((count, booking) => {
      if (!count[booking.instructor.id]) {
        count[booking.instructor.id] = 0;
      }
      count[booking.instructor.id]++;
      return count;
    }, {});

    return (
      <div className='flex py-8 border-b' key={monthName}>
        <MUIDataTable
          title={monthName}
          data={data}
          columns={columns}
          options={options}
          className="!important w-3/4 mr-8"
        />
        <div className='space-y-8'>
          <h1 className='border-black border-b'>{monthName}</h1>
          <table>
  <tbody>
    <tr className='mx-8'>
      <td className='text-white  text-center font-bold text-lg px-4 bg-black rounded-full'>
        Total Bookings:
      </td>
      <td className='text-white text-center font-bold text-lg px-4 bg-black rounded-full'>
        <span className='block '>{data.length}</span>
      </td>
    </tr>
    <tr>
      <td className='text-white text-center font-bold text-lg px-4 bg-black rounded-full'>
        Instructors:
      </td>
      <td className='text-white pr-4 text-center font-bold text-lg px-4 bg-black rounded-full'>
        <span>
          <span className='block'>{Object.keys(countInstructors).length}</span>
        </span>
      </td>
    </tr>
  </tbody>
</table>

        </div>
      </div>
    );
  });

  return (
    <div>
      <StudentNavBar />
      <StudentSideBar />
      <div className="pl-72">{tables}</div>
    </div>
  );
};

export default BookingsTable;
