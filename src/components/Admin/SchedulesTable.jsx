import React, { useState, useEffect } from "react";
import { authenticatedFetch } from "../../api";
import MUIDataTable from "mui-datatables";
import Navbar from "./Navbar";
import AddSchedule from "./AdminMenu/DashBoard/AddSchedule";
import BackTop from "./BackTop";
import UserLocation from "./UserLocation";

const SchedulesTable = () => {
  const [schedules, setSchedules] = useState([]);
  const [isAddScheduleOpen, setIsAddScheduleOpen] = useState(false);

  useEffect(() => {
    authenticatedFetch(`/flights_schedules`)
      .then((response) => response.json())
      .then((data) => setSchedules(data))
      .catch((error) => console.error(error));
  }, []);
  console.log(schedules);

  const ScheduleData = schedules.map((schedule) => {
    const startTime = new Date(schedule.start_time);
    const stopTime = new Date(schedule.stop_time);

    startTime.setHours(startTime.getHours() - 3);
    stopTime.setHours(stopTime.getHours() - 3);

    const timeOptions = { hour: "numeric", minute: "numeric" };

    return {
      date: schedule.date,
      student: `${schedule.student.first_name} ${schedule.student.last_name}`,
      aircraft: schedule.aircraft,
      instructor: `${schedule.instructor.first_name} ${schedule.instructor.last_name}`,
      destination: schedule.destination,
      duration: schedule.duration,
      startTime: startTime.toLocaleTimeString(undefined, timeOptions),
      stopTime: stopTime.toLocaleTimeString(undefined, timeOptions),
    };
  });

  const handleOpenAddSchedule = () => {
    setIsAddScheduleOpen(true);
  };

  const handleCloseAddSchedule = () => {
    setIsAddScheduleOpen(false);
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
      name: "startTime",
      label: "Start",
      options: {
        filter: true,
        sort: true,
      },
    },
    {
      name: "stopTime",
      label: "Stop",
      options: {
        filter: true,
        sort: true,
      },
    },
    {
      name: "destination",
      label: "Dest..",
      options: {
        filter: true,
        sort: true,
      },
    },
    {
      name: "duration",
      label: "Dur..",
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
        <div className="bg-cl1-image bg-cover">
          <UserLocation />
        </div>
        <div className="bg-blue-500 text-center text-white mb-4 flex">
          <h1 className="bg-blue-900 p-4 border mx-8  my-2">
            {schedules.length} Flights
          </h1>

          {/* Button to open AddSchedule */}
          <button
            className="p-4  my-2 border bg-green-500 hover:bg-blue-900"
            onClick={handleOpenAddSchedule}
          >
            Add Flight
          </button>
        </div>

        <div className="flex flex-row  ">
          <MUIDataTable
            title={"Flights Schedule"}
            data={ScheduleData}
            columns={columns}
            options={options}
            className="text-xs text-gray-500 bg-gray-200 w-full  p-2 !important"
          />
          <div className="fixed"></div>
        </div>

        {/* AddSchedule component as a popup form */}
        {isAddScheduleOpen && (
          <div className="fixed bg-transparent  inset-0  flex items-center justify-center z-50">
            <div className="modal-overlay bg-black opacity-25"></div>
            <div className="modal bg-white rounded-lg p-4">
              <button
                onClick={handleCloseAddSchedule}
                className="absolute top-14 right-36  pr-32 text-8xl text-gray-500 hover:text-red-700"
              >
                &times;
              </button>
              <AddSchedule
              />
            </div>
          </div>
        )}
      </div>

      <BackTop />
    </div>
  );
};

export default SchedulesTable;
