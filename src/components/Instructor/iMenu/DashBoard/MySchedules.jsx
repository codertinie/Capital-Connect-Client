import React, { useState, useEffect } from "react";
import { authenticatedFetch } from "../../../../api";
import MUIDataTable from "mui-datatables";

const MySchedules = () => {
  const [schedules, setSchedules] = useState([])


   // to access the user object in a different component
   const user = JSON.parse(localStorage.getItem("user"));


    // Flight Schedules
    useEffect(() => {
      authenticatedFetch(`/flights_schedules?instructor_id=${user.id}`)
        .then((response) => response.json())
        .then((data) => setSchedules(data))
        .catch((error) => console.error(error));
    }, [user.id]);

    const getSchedules = (instructorId) => {
      return schedules.filter((schedule) => {
        return schedule.instructor.id === instructorId;
      });
    };

    const AllSchedules = getSchedules(user.id);

    const data = AllSchedules.map((schedule) => ({
      date: schedule.date,
      student: `${schedule.student.first_name} ${schedule.student.last_name}`,
      aircraft: schedule.aircraft,
      instructor: `${schedule.instructor.first_name} ${schedule.instructor.last_name}`,
      destination: schedule.destination,
      duration: schedule.duration,
      startTime: new Date(schedule.start_time).toLocaleTimeString('en-US', {timeZone: 'Africa/Nairobi', hour: 'numeric', minute: 'numeric', hour12: true }),
      stopTime: new Date(schedule.stop_time).toLocaleTimeString('en-US', {timeZone: 'Africa/Nairobi', hour: 'numeric', minute: 'numeric', hour12: true })
    }));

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
