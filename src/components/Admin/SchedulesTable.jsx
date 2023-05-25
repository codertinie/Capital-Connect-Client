import React, { useState, useEffect } from "react";
import MUIDataTable from "mui-datatables";
import Navbar from "./Navbar";
import AddSchedule from "./AdminMenu/DashBoard/AddSchedule";
import BackTop from "./BackTop";

const SchedulesTable = () => {
  const [schedules, setSchedules] = useState([]);
  useEffect(() => {
    fetch(`https://cc-api-ku90.onrender.com/flights_schedules`)
      .then((response) => response.json())
      .then((data) => setSchedules(data))
      .catch((error) => console.error(error));
  }, []);
  console.log(schedules)

  const ScheduleData = schedules.map((schedule) => {
    const startTime = new Date(schedule.start_time);
    const stopTime = new Date(schedule.stop_time);

    startTime.setHours(startTime.getHours() - 3);
    stopTime.setHours(stopTime.getHours() - 3);

    const timeOptions = { hour: 'numeric', minute: 'numeric' };

    return {
      date: schedule.date,
      student: `${schedule.student.first_name} ${schedule.student.last_name}`,
      aircraft: schedule.aircraft,
      instructor: `${schedule.instructor.first_name} ${schedule.instructor.last_name}`,
      destination: schedule.destination,
      duration: schedule.duration,
      startTime: startTime.toLocaleTimeString(undefined, timeOptions),
      stopTime: stopTime.toLocaleTimeString(undefined, timeOptions)
    };
  });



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
        filter: true,
        sort: true,
      },
    },
    {
      name: "instructor",
      label: "INSTRUCTOR",
      options: {
        filter: true,
        sort: true,
      },
    },
    {
      name: "aircraft",
      label: "AIRCRAFT",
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
      name: 'destination',
      label: 'Dest..',
      options: {
        filter: true,
        sort: true,
      },
    },
    {
      name: 'duration',
      label: 'Dur..',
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
    <div className="">
      <Navbar />
      <div className="my-6 pl-0 md:pl-64 mx-4   ">

        <div className="flex  ">
          {/* <h2 className="text-lg font-medium mb-4 border-b border-black">All Schedules</h2> */}
          <MUIDataTable
            title={"Flights Schedule"}
            data={ScheduleData}
            columns={columns}
            options={options}
            className="text-xs text-gray-500 bg-gray-200 w-3/4  p-2 !important"
          />

          <AddSchedule
          schedules = {ScheduleData}
           />
        </div>

      </div>

      <BackTop />
    </div>
  );
};

export default SchedulesTable;