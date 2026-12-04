import React, { useState, useEffect } from 'react';
import { authenticatedFetch } from "../../api";
import MUIDataTable from 'mui-datatables';
import Navbar from './Navbar';
import UserLocation from './UserLocation';
import BackTop from './BackTop';


const Bookings = () => {
  const [bookings, setBookings] = useState([]);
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
  ];



  useEffect(() => {
    authenticatedFetch(`/bookings`)
      .then((response) => response.json())
      .then((data) => setBookings(data))
      .catch((error) => console.error(error));
  }, []);
  console.log(bookings)

  const data = bookings.map((booking) => ({
    date: booking.date,
    studentName: `${booking.student.first_name} ${booking.student.last_name}`,
    aircraft: booking.aircraft,
    instructor: `${booking.instructor.first_name} ${booking.instructor.last_name}`,
    destination: booking.destination,
    duration: booking.duration,
  }));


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

  return (
    <div>
        <Navbar />
        <div className="my-6 pl-0 md:pl-64  mx-4 md:mx-4">
        <div className="bg-cl1-image bg-cover">
          <UserLocation   />
        </div>
        <div className="bg-blue-500 text-center text-white mb-4 ">
          <h1 className=" p-4 ">
            {bookings.length} Bookings
          </h1>


        </div>
      <MUIDataTable
        title="Bookings"
        data={data}
        columns={columns}
        options={options}
        className="!important"
      />
    </div>
    <BackTop/>
    </div>
  );
};

export default Bookings;
