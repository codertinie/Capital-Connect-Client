import React, { useState, useEffect } from "react";
import { Link } from 'react-router-dom';
import MUIDataTable from 'mui-datatables';
import Navbar from "../../Navbar";


const ListInstructors = () => {
  const[instructors, setInstructors] = useState([])

  useEffect(() => {
    fetch("https://cc-api-ku90.onrender.com/instructors")
    .then(resp => resp.json())
    .then((data) => {
      console.log(data)
      setInstructors(data)
    })
  },[])

    const data = instructors.map((instructor) => ({
        id: instructor.id,
        name: `${instructor.first_name} ${instructor.last_name}`,
        email:instructor.email,
        gender: instructor.gender
      }));


  const columns = [

    {
      name: 'name',
      label: 'Name',
      options: {
        filter: true,
        sort: true,
        customBodyRender: (value, tableMeta) => {

          return (
            <Link to={`/instructorid/${data[tableMeta.rowIndex].id}`} className="hover:text-blue-500 " title="View Profile">
              {value}
            </Link>
          );
        },
      },

    },
    {
        name: 'email',
        label: 'Email',
        options: {
          filter: false,
          sort: true,
          customBodyRender: (value, tableMeta) => {

            return (
              <Link to={`/instructorid/${data[tableMeta.rowIndex].id}`} className="hover:text-blue-500 " title="View Profile">
                {value}
              </Link>
            );
          },
        },

      },
    {
      name: 'gender',
      label: 'Gender',
      options: {
        filter: true,
        sort: true,
      },
    }
  ];



  const options = {
    filterType: 'checkbox',
    responsive: 'standard',
    selectableRows: false,
    rowsPerPageOptions: [5, 10, 15],
    downloadOptions: {
      filename: 'students.csv',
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
    // customToolbar: () => (
    //     // <button onClick={handleOpen}>Add Entry</button>
    //   ),
  };

  return (
    <div>
      <Navbar/>
    <MUIDataTable
    title="Instructors"
    data={data}
    columns={columns}
    options={options}
    className="text-xs text-gray-500 bg-gray-200 p-2 !important"
  />
  </div>
  );
};

export default ListInstructors;
