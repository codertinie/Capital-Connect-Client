import React, { useState, useEffect } from "react";
import MUIDataTable from "mui-datatables";
import StudentNavBar from "../../StudentNavBar";
import { StudentSideBar } from "../../StudentSideBar";
import BackTop from "../../../Admin/BackTop";

const BookingsTable = () => {
  // to access the user object in a different component
  const user = JSON.parse(localStorage.getItem("user"));

  const [bookings, setBookings] = useState([]);

  //   useEffect(() => {
  //     fetch(`https://cc-api-ku90.onrender.com/bookings?student_id=${user.id}`)
  //       .then((response) => response.json())
  //       .then((data) => setBookings(data))
  //       .catch((error) => console.error(error));
  //   }, []);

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
      name: "studentName",
      label: "Student",
      options: {
        filter: false,
        sort: true,
      },
    },
    {
      name: "aircraft",
      label: "Aircraft",
      options: {
        filter: true,
        sort: true,
      },
    },
    {
      name: "instructor",
      label: "Instructor",
      options: {
        filter: true,
        sort: true,
      },
    },
    {
      name: "destinationtype",
      label: "Destination",
      options: {
        filter: true,
        sort: true,
      },
    },
    {
      name: "duration",
      label: "Duration",
      options: {
        filter: true,
        sort: true,
      },
    },
  ];

  const options = {
    filterType: "checkbox",
    responsive: "standard",
    selectableRows: false,
    rowsPerPageOptions: [5, 10, 15],
    downloadOptions: {
      filename: "bookings.csv",
    },
    viewColumns: true,
    pagination: true,
    textLabels: {
      //...
    },
    headCells: [
      //...
    ],
    cellStyle: {
      //...
    },
    cellClassName: "p-2",
  };

  // Generate an array of 12 tables, one for each month

  const monthNames = [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December",
  ];
  useEffect(() => {
    fetch(`https://cc-api-ku90.onrender.com/bookings?student_id=${user.id}`)
      .then((response) => response.json())
      .then((data) => setBookings(data))
      .catch((error) => console.error(error));
  }, [user.id]);
  console.log(bookings);

  const tables = [];
  for (let i = 0; i < 12; i++) {
    const monthName = monthNames[i];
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

    tables.push(
      <div
        className="lg:flex py-8 border-b border-black bg-cl1-image"
        key={monthName}
      >
        {/* <h2>Bookings - Month {monthName}</h2> */}
        <MUIDataTable
          title={monthName}
          data={data}
          columns={columns}
          options={options}
          className="!important lg:w-3/4 lg:mr-8 mx-2 lg:mx-0"
        />
        <div className="space-y-8">
          <h1 className="border-black border-b hidden lg:block  ">
            {monthName}
          </h1>
          <div className=" text-white mx-32 lg:mx-0 text-center font-bold text-lg px-4 bg-black rounded-full  ">
            Total Bookings{" "}
            <span className="block border-t border-white">{data.length}</span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div>
      <StudentNavBar />
      <StudentSideBar />

      <div className="md:pl-72">{tables}</div>
      <BackTop />
    </div>
  );
};

export default BookingsTable;
