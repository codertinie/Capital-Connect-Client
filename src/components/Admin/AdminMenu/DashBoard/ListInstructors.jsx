import React, { useState, useEffect } from "react";
import { authenticatedFetch } from "../../../../api";
import { Link } from "react-router-dom";
import MUIDataTable from "mui-datatables";
import Navbar from "../../Navbar";
import UserLocation from "../../UserLocation";
import AddUsers from "./AddUsers";
import BackTop from "../../BackTop";

const ListInstructors = () => {
  const [instructors, setInstructors] = useState([]);
  const [isAddUsersOpen, setIsAddUsersOpen] = useState(false);

  useEffect(() => {
    authenticatedFetch("/instructors")
      .then((resp) => resp.json())
      .then((data) => {
        console.log(data);
        setInstructors(data);
      });
  }, []);

  const data = instructors.map((instructor) => ({
    id: instructor.id,
    name: `${instructor.first_name} ${instructor.last_name}`,
    email: instructor.email,
    gender: instructor.gender,
  }));

  const columns = [
    {
      name: "name",
      label: "Name",
      options: {
        filter: true,
        sort: true,
        customBodyRender: (value, tableMeta) => {
          return (
            <Link
              to={`/instructorid/${data[tableMeta.rowIndex].id}`}
              className="hover:text-blue-500 "
              title="View Profile"
            >
              {value}
            </Link>
          );
        },
      },
    },
    {
      name: "email",
      label: "Email",
      options: {
        filter: false,
        sort: true,
        customBodyRender: (value, tableMeta) => {
          return (
            <Link
              to={`/instructorid/${data[tableMeta.rowIndex].id}`}
              className="hover:text-blue-500 "
              title="View Profile"
            >
              {value}
            </Link>
          );
        },
      },
    },
    {
      name: "gender",
      label: "Gender",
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
      filename: "students.csv",
    },
    viewColumns: true,
    pagination: true,
    textLabels: {
      body: {
        noMatch: "Sorry, no matching records found",
        toolTip: "Sort",
      },
      pagination: {
        next: "Next Page",
        previous: "Previous Page",
        rowsPerPage: "Rows per page:",
        displayRows: "of",
      },
      toolbar: {
        search: "Search",
        downloadCsv: "Download CSV",
        print: "Print",
        viewColumns: "View Columns",
        filterTable: "Filter Table",
      },
      filter: {
        all: "All",
        title: "FILTERS",
        reset: "RESET",
      },
      viewColumns: {
        title: "Show Columns",
        titleAria: "Show/Hide Table Columns",
      },
      selectedRows: {
        text: "row(s) selected",
        delete: "Delete",
        deleteAria: "Delete Selected Rows",
      },
    },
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
    // customToolbar: () => (
    //     // <button onClick={handleOpen}>Add Entry</button>
    //   ),
  };

   // POpup forming

   const handleOpenAddUsers = () => {
    setIsAddUsersOpen(true);
  };

  const handleCloseAddUsers = () => {
    setIsAddUsersOpen(false);
  };

  return (
    <div className="">
    <Navbar />
    <div className="my-6 pl-0 md:pl-64 mx-4 ">
      <div className="bg-cl1-image bg-cover ">
        <UserLocation  />
      </div>
      <div className="bg-blue-500 text-center text-white mb-4  flex">
        <h1 className="bg-blue-900 p-4 border mx-8  my-2">
          {instructors.length} Instructors
        </h1>

        {/* Button to open AddSchedule */}
        <button
          className="p-4  my-2 border bg-green-500 hover:bg-blue-900"
          onClick={handleOpenAddUsers}
        >
          Add Instructor
        </button>
      </div>
      {/* <div className="flex"> */}

      <MUIDataTable
        title="INSTRUCTORS"
        data={data}
        columns={columns}
        options={options}
        className="text-xs text-gray-500  bg-gray-200 p-2 !important"
      />
    </div>

    {/* AddUsers component as a popup form */}
    {isAddUsersOpen && (
      <div className="fixed bg-transparent  inset-0  flex items-center justify-center z-50">
        <div className="modal w-1/2 bg-white rounded-lg p-4">
          <button
            onClick={handleCloseAddUsers}
            className="absolute top-16 right-36  pr-52  text-8xl text-gray-500 hover:text-red-700"
          >
            &times;
          </button>
          <AddUsers />
        </div>
      </div>
    )}
    <BackTop />
  </div>
  );
};

export default ListInstructors;
