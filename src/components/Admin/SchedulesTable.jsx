import React, { useEffect, useState } from "react";
import { authenticatedFetch } from "../../api";
import MUIDataTable from "mui-datatables";
import Navbar from "./Navbar";
import AddSchedule from "./AdminMenu/DashBoard/AddSchedule";
import BackTop from "./BackTop";
import UserLocation from "./UserLocation";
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

const displayTime = (value) => {
  if (!value) return "—";
  const text = String(value);
  const match = text.match(/T?(\d{2}):(\d{2})/);
  if (!match) return text;
  const hour = Number(match[1]);
  const minute = match[2];
  const suffix = hour >= 12 ? "PM" : "AM";
  const displayHour = hour % 12 || 12;
  return `${displayHour}:${minute} ${suffix}`;
};

const SchedulesTable = () => {
  const [schedules, setSchedules] = useState([]);
  const [isAddScheduleOpen, setIsAddScheduleOpen] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const loadSchedules = () => {
    setLoading(true);
    authenticatedFetch("/flights_schedules")
      .then((response) => {
        if (!response.ok) throw new Error("Unable to load flight schedules.");
        return response.json();
      })
      .then((data) => setSchedules(Array.isArray(data) ? data : []))
      .catch((requestError) => {
        console.error(requestError);
        setError("Flight schedules could not be loaded. Please refresh the page.");
      })
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    loadSchedules();
  }, []);

  const data = schedules.map((schedule) => ({
    date: displayDate(schedule.date),
    student: fullName(schedule.student),
    instructor: fullName(schedule.instructor),
    aircraft: schedule.aircraft || "—",
    startTime: displayTime(schedule.start_time || schedule.time),
    stopTime: displayTime(schedule.stop_time),
    destination: schedule.destination || "—",
    duration: schedule.duration || "—",
  }));

  const columns = [
    { name: "date", label: "Date", options: { filter: true, sort: true } },
    { name: "student", label: "Student", options: { filter: true, sort: true } },
    { name: "instructor", label: "Instructor", options: { filter: true, sort: true } },
    { name: "aircraft", label: "Aircraft", options: { filter: true, sort: true } },
    { name: "startTime", label: "Start", options: { filter: true, sort: true } },
    { name: "stopTime", label: "End", options: { filter: true, sort: true } },
    { name: "destination", label: "Destination", options: { filter: true, sort: true } },
    { name: "duration", label: "Duration", options: { filter: true, sort: true } },
  ];

  const options = {
    filterType: "checkbox",
    responsive: "standard",
    selectableRows: "none",
    rowsPerPageOptions: [5, 10, 15],
    downloadOptions: { filename: "capital-connect-flight-schedules.csv" },
    viewColumns: true,
    pagination: true,
    textLabels: {
      body: {
        noMatch: loading ? "Loading flight schedules..." : "No matching flights found",
        toolTip: "Sort",
      },
      pagination: {
        next: "Next Page", previous: "Previous Page",
        rowsPerPage: "Rows per page:", displayRows: "of",
      },
      toolbar: {
        search: "Search flights",
        downloadCsv: "Download CSV",
        print: "Print",
        viewColumns: "View Columns",
        filterTable: "Filter Table",
      },
      filter: { all: "All", title: "FILTERS", reset: "RESET" },
      viewColumns: { title: "Show Columns", titleAria: "Show/Hide Table Columns" },
    },
  };

  const closeAddSchedule = () => {
    setIsAddScheduleOpen(false);
    loadSchedules();
  };

  return (
    <div>
      <Navbar />
      <main className="cc-dashboard md:ml-64">
        <div className="cc-dashboard__heading">
          <div>
            <p className="cc-dashboard__eyebrow">Capital Connect / Operations</p>
            <h1 className="cc-dashboard__title">Flight Schedules</h1>
            <p className="cc-dashboard__subtitle">Manage training flights, aircraft and instructor assignments.</p>
          </div>
          <div className="rounded-xl bg-white px-5 py-3 border border-slate-200">
            <p className="text-xs font-semibold text-slate-500">SCHEDULED FLIGHTS</p>
            <p className="text-2xl font-bold text-blue-900">{schedules.length}</p>
          </div>
        </div>

        <div className="cc-panel mb-5">
          <UserLocation />
        </div>

        {error && <div role="alert" className="mb-4 rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-700">{error}</div>}

        <section className="cc-panel">
          <div className="cc-panel__heading">
            <div>
              <h2 className="cc-panel__title">Training schedule</h2>
              <p className="cc-panel__description">Search, filter or export scheduled flights</p>
            </div>
            <button
              type="button"
              onClick={() => setIsAddScheduleOpen(true)}
              className="inline-flex items-center gap-2 rounded-lg bg-blue-900 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-800"
            >
              <span aria-hidden="true">+</span> Add flight
            </button>
          </div>
          <MUIDataTable
            title={loading ? "Loading..." : "Scheduled flights"}
            data={data}
            columns={columns}
            options={options}
          />
        </section>
      </main>

      {isAddScheduleOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-slate-950/50 p-4">
          <div className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-xl bg-white p-5 shadow-2xl">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="text-lg font-bold text-blue-950">Add a flight schedule</h2>
              <button
                type="button"
                onClick={closeAddSchedule}
                aria-label="Close form"
                className="rounded-lg px-3 py-1 text-2xl leading-none text-slate-500 hover:bg-slate-100 hover:text-red-600"
              >
                &times;
              </button>
            </div>
            <AddSchedule onCreated={closeAddSchedule} />
          </div>
        </div>
      )}
      <BackTop />
    </div>
  );
};

export default SchedulesTable;
