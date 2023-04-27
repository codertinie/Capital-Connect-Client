import React from 'react';
import MUIDataTable from 'mui-datatables';
import AdminData from './AdminData.json';
import Navbar from './Navbar';

const Bookings = () => {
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
      name: 'startTime',
      label: 'Start',
      options: {
        filter: true,
        sort: true,
      },
    },
    {
      name: 'stopTime',
      label: 'Stop',
      options: {
        filter: true,
        sort: true,
      },
    },
    {
      name: 'destinationType',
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

  const data = AdminData.bookings.map((booking) => ({
    studentName: booking.studentName,
    aircraft: booking.aircraft,
    instructor: booking.instructor,
    date: booking.date,
    startTime:booking.timeStart,
    stopTime:booking.timeStop,
    duration:booking.duration,
    destinationType:booking.destinationType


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
        <div className="py-4 border-blue-900 border-2 rounded-md">
          <h1 className=" text-black text-center text-2xl font-medium">
            All Bookings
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
    </div>
  );
};

export default Bookings;
