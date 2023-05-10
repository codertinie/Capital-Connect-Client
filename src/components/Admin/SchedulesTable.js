import React, { useState, useEffect } from "react";
import MUIDataTable from "mui-datatables";
import PopupForm from "./AdminMenu/PopForm";
import Navbar from "./Navbar";
import AddSchedule from "./AdminMenu/DashBoard/AddSchedule";

const SchedulesTable = () => {
  const [schedules, setSchedules] = useState([]);
  useEffect(() => {
    fetch(`https://cc-api-ku90.onrender.com/flights_schedules`)
      .then((response) => response.json())
      .then((data) => setSchedules(data))
      .catch((error) => console.error(error));
  }, []);
  console.log(schedules)

  const ScheduleData = schedules.map((schedule) => ({
    date: schedule.date,
    studentName: `${schedule.student.first_name} ${schedule.student.last_name}`,
    aircraft: schedule.aircraft,
    instructor: `${schedule.instructor.first_name} ${schedule.instructor.last_name}`,
    destination: schedule.destination,
    duration: schedule.duration,
    startTime: schedule.start_time,
    stopTime: schedule.stop_time
  }));


  const columns = [
    {
      name: "date",
      label: "Date",
      options: {
        filter: true,
        sort: true,
      },
    },
    // {
    //   name: "code",
    //   label:"CODE",
    //   options:{
    //     filter: false,
    //     sort: false,
    //   },
    // },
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
    // cellClassName: "p-2",
    // customToolbar: () => (
    //   <button onClick={handleOpen}>Add Entry</button>
    // ), // add button to open popup form
  };

  return (
   <div>
    <Navbar/>
     <div className="my-6 pl-0 md:pl-64 mx-4 ">


     <AddSchedule />




     <div>
     <h2 className="text-lg font-medium mb-4 border-b border-black">All Schedules</h2>
     <MUIDataTable
        title={"Flights Schedule"}
        data={ScheduleData}
        columns={columns}
        options={options}
        className="text-xs text-gray-500 bg-gray-200 p-2 !important"
      />
     </div>



    </div>
   </div>
  );
};

export default SchedulesTable;