import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import MUIDataTable from "mui-datatables";
import AdminData from "../../AdminData.json";
import AddStudent from "../../AddStudent";
import UserCard from "./StudentCard";
import Signup from "../../../Register/Signup";
// import Navbar from './Navbar';

const ListStudents = () => {
  const [students, setStudents] = useState([]);

  useEffect(() => {
    fetch("https://cc-api-ku90.onrender.com/students")
      .then((resp) => resp.json())
      .then((data) => {
        console.log(data);
        setStudents(data);
      });
  }, []);
  console.log(students);

  const data = students.map((student) => ({
    id: student.id,
    name: `${student.first_name} ${student.last_name}`,
    email: student.email,
    gender: student.gender,
    phone_number: student.phone_number,
  }));
  const [open, setOpen] = useState(false); // state for the popup form
  const [dataTableData, setDataTableData] = useState(data);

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
      name: "name",
      label: "Name",
      options: {
        filter: true,
        sort: true,
        customBodyRender: (value, tableMeta) => {
          return (
            <Link
              to={`/studentid/${students[tableMeta.rowIndex].id}`}
              className="hover:text-blue-500 hover:text-lg"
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
        filter: true,
        sort: true,
        customBodyRender: (value, tableMeta) => {
          return (
            <Link
              to={`/studentid/${students[tableMeta.rowIndex].id}`}
              className="hover:text-blue-500 hover:text-lg"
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
    {
      name: "phone_number",
      label: "Telphone",
      options: {
        filter: true,
        sort: true,
      },
    },
    // {
    //   name:'bloodGroup',
    //   label:'BLOOD G',
    //   options:{
    //     filter: true,
    //     sort: true,
    //   }
    // }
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
    customToolbar: () => <button onClick={handleOpen}>Add Entry</button>,
  };

  return (
    <div className="flex bg-blue-200 justify-end ">
      <div className="my-6 pl-0 md:pl-32  mx-4 md:mx-auto max-w-screen-lg  ">
        <div className="py-4 border-blue-900 border-b-2 mb-8 ">
          <h1 className=" text-black text-start text-2xl font-medium">
            List Students
          </h1>
        </div>
        <MUIDataTable
          title="STUDENTS"
          data={data}
          columns={columns}
          options={options}
          className="text-xs text-gray-500 bg-gray-200 p-2 !important"
        />
        {open && (
          <AddStudent handleClose={handleClose} handleSubmit={handleSubmit} />
        )}
      </div>
      <div className="md:pr-48 pt-12 ">
        <h1 className="border-b-2 font-medium text-2xl border-blue-900">
          Add Students
        </h1>
        <Signup />
      </div>
    </div>
  );
};

export default ListStudents;
