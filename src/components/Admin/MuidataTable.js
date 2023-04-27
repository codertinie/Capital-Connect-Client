import React, { useState, useEffect } from "react";
import MUIDataTable from "mui-datatables";
import PopupForm from "./AdminMenu/PopForm";
import Navbar from "./Navbar";

const MuidataTable = () => {
  const [open, setOpen] = useState(false); // state for the popup form
  const [dataTableData, setDataTableData] = useState([]
    // {
    //   student: "Martin Munyao",
    //   flying_time: "11am - 2pm",
    //   instructor: "Kennedy Munyao",
    //   date: "22-03-2023",
    // },
  ); // initial data for the table

  useEffect(() => {
    console.log(dataTableData);
  }, [dataTableData]);

  const handleOpen = () => {
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
  };

  const handleSubmit = (data) => {

    // handle submitting data from the popup form to add a new entry to the table
    setDataTableData([...dataTableData, data]);
    setOpen(false);
  };

  const columns = [
    {
      name: "date",
      label: "Date",
      options: {
        filter: true,
        sort: true,
      },
    },
    {
      name: "code",
      label:"CODE",
      options:{
        filter: false,
        sort: false,
      },
    },
    {
      name: "student",
      label: "Student",
      options: {
        filter: false,
        sort: true,
      },
    },
    {
      name: "instructor",
      label: "INSTRUCTOR",
      options: {
        filter: true,
        sort: false,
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

  const options = {
    filterType: "checkbox",
    responsive: "standard",
    headCells: [
      {
        style: {
          fontSize: "14px",
          fontWeight: "bold",
          backgroundColor: "#E5E7EB",
        },
        className: "border-b-2 border-gray-300 p-2",
      },
    ],
    cellStyle: {
      fontSize: "12px",
    },
    cellClassName: "p-2",
    customToolbar: () => (
      <button onClick={handleOpen}>Add Entry</button>
    ), // add button to open popup form
  };

  return (
   <div>
    <Navbar/>
     <div className="my-6 pl-0 md:pl-64 mx-4">
     <div className="py-4 border-blue-900 border-2 rounded-md">
          <h1 className=" text-black text-center text-2xl font-medium">
            All Schedules
          </h1>
        </div>

      <MUIDataTable
        title={"Flights Schedule"}
        data={dataTableData}
        columns={columns}
        options={options}
        className="text-xs text-gray-500 bg-gray-200 p-2 !important"
      />
      {open && (
        <PopupForm
          handleClose={handleClose}
          handleSubmit={handleSubmit}
        />
      )}
    </div>
   </div>
  );
};

export default MuidataTable;
