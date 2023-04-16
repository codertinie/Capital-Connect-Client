import React, { useState, useEffect } from "react";
import MUIDataTable from "mui-datatables";

const MySchedules = () => {


  const columns = [
    {
      name: "student",
      label: "Student",
      options: {
        filter: false,
        sort: true,
      },
    },
    {
      name: "flying_time",
      label: "Flying time",
      options: {
        filter: true,
        sort: true,
      },
    },
    // {
    //   name: "instructor",
    //   label: "Instructor",
    //   options: {
    //     filter: true,
    //     sort: false,
    //   },
    // },
    {
      name: "date",
      label: "Date",
      options: {
        filter: true,
        sort: true,
      },
    },
  ];
  const data = [
    {
      student: "Martin Munyao",
      flying_time: "11am - 2pm",
      instructor: "Kennedy Munyao",
      date: "22-03-2023"
    },
    {
      student: "Eunice Munyao",
      flying_time: "2am - 4pm",
      instructor: "Kennedy Munyao",
      date: "22-03-2023"
    },
    {
      student: "elizabeth Syokau",
      flying_time: "9am - 11am",
      instructor: "Sharon pilot",
      date: "22-03-2023"
    }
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
  };

  return (
   <div>
     <div className="my-6 pl-0 mx-auto max-w-screen-lg">
     {/* <div className="py-4 border-blue-900 border-2 rounded-md">
          <h1 className=" text-black text-center text-2xl font-medium">
            My Schedules
          </h1>
        </div> */}

      <MUIDataTable
        title={"My Schedules"}
        data={data}
        columns={columns}
        options={options}
        className="text-xs text-gray-500 bg-gray-200 p-2 !important"
      />
    </div>
   </div>
  );
};

export default MySchedules;
