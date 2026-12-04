import React, { useEffect, useState } from "react";
import { authenticatedFetch } from "../../api";
import MUIDataTable from "mui-datatables";
import Navbar from "./Navbar";
import UserLocation from "./UserLocation";
import BackTop from "./BackTop";
import "../Dashboard.css";

const fullName = (person) => {
  if (!person) return "Unassigned";
  return [person.first_name, person.last_name].filter(Boolean).join(" ") || person.username || "—";
};

const displayDate = (value) => {
  if (!value) return "—";
  const date = new Date(`${String(value).slice(0, 10)}T00:00:00`);
  return Number.isNaN(date.getTime()) ? value : date.toLocaleDateString([], {
    day: "numeric", month: "short", year: "numeric"
  });
};

const Bookings = () => {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;
    authenticatedFetch("/bookings")
      .then((response) => {
        if (!response.ok) throw new Error("Unable to load bookings.");
        return response.json();
      })
      .then((data) => {
        if (active) setBookings(Array.isArray(data) ? data : []);
      })
      .catch((requestError) => {
        console.error(requestError);
        if (active) setError("Bookings could not be loaded. Please refresh the page.");
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => { active = false; };
  }, []);

  const data = bookings.map((booking) => ({
    date: displayDate(booking.date),
    studentName: fullName(booking.student),
    aircraft: booking.aircraft || "—",
    instructor: fullName(booking.instructor),
    destination: booking.destination || "—",
    duration: booking.duration || "—",
  }));

  const columns = [
    { name: "date", label: "Date", options: { filter: true, sort: true } },
    { name: "studentName", label: "Student", options: { filter: true, sort: true } },
    { name: "aircraft", label: "Aircraft", options: { filter: true, sort: true } },
    { name: "instructor", label: "Instructor", options: { filter: true, sort: true } },
    { name: "destination", label: "Destination", options: { filter: true, sort: true } },
    { name: "duration", label: "Duration", options: { filter: true, sort: true } },
  ];

  const options = {
    filterType: "checkbox",
    responsive: "standard",
    selectableRows: "none",
    rowsPerPageOptions: [5, 10, 15],
    downloadOptions: { filename: "capital-connect-bookings.csv" },
    viewColumns: true,
    pagination: true,
    textLabels: {
      body: {
        noMatch: loading ? "Loading bookings..." : "No matching bookings found",
        toolTip: "Sort",
      },
      pagination: {
        next: "Next Page", previous: "Previous Page",
        rowsPerPage: "Rows per page:", displayRows: "of",
      },
      toolbar: {
        search: "Search bookings",
        downloadCsv: "Download CSV",
        print: "Print",
        viewColumns: "View Columns",
        filterTable: "Filter Table",
      },
      filter: { all: "All", title: "FILTERS", reset: "RESET" },
      viewColumns: { title: "Show Columns", titleAria: "Show/Hide Table Columns" },
    },
  };

  return (
    <div>
      <Navbar />
      <main className="cc-dashboard md:ml-64">
        <div className="cc-dashboard__heading">
          <div>
            <p className="cc-dashboard__eyebrow">Capital Connect / Operations</p>
            <h1 className="cc-dashboard__title">Flight Bookings</h1>
            <p className="cc-dashboard__subtitle">Review and search flight booking requests.</p>
          </div>
          <div className="rounded-xl bg-white px-5 py-3 border border-slate-200">
            <p className="text-xs font-semibold text-slate-500">TOTAL BOOKINGS</p>
            <p className="text-2xl font-bold text-blue-900">{bookings.length}</p>
          </div>
        </div>

        <div className="cc-panel mb-5">
          <UserLocation />
        </div>

        {error && <div role="alert" className="mb-4 rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-700">{error}</div>}

        <section className="cc-panel">
          <div className="cc-panel__heading">
            <div>
              <h2 className="cc-panel__title">All bookings</h2>
              <p className="cc-panel__description">Search, filter or export your booking records</p>
            </div>
          </div>
          <MUIDataTable
            title={loading ? "Loading..." : "Booking records"}
            data={data}
            columns={columns}
            options={options}
          />
        </section>
      </main>
      <BackTop />
    </div>
  );
};

export default Bookings;
