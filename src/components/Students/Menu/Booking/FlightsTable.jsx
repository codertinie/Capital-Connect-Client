import React, { useEffect, useMemo, useState } from "react";
import MUIDataTable from "mui-datatables";
import { authenticatedFetch } from "../../../../api";
import StudentNavBar from "../../StudentNavBar";
import { StudentSideBar } from "../../StudentSideBar";
import BackTop from "../../../Admin/BackTop";
import "../../../Dashboard.css";

const getUser = () => { try { return JSON.parse(localStorage.getItem("user") || "null"); } catch { return null; } };
const formatDate = (value) => {
  if (!value) return "—";
  const date = new Date(`${String(value).slice(0, 10)}T00:00:00`);
  return Number.isNaN(date.getTime()) ? value : date.toLocaleDateString(undefined, { day: "numeric", month: "short", year: "numeric" });
};
const formatTime = (value) => {
  if (!value) return "—";
  if (/^\d{1,2}:\d{2}/.test(String(value))) return String(value).slice(0, 5);
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? value : date.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
};

const FlightsTable = () => {
  const user = getUser();
  const [schedules, setSchedules] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!user || user.type !== "Student") { window.location.replace("/"); return; }
    let active = true;
    authenticatedFetch(`/flights_schedules?student_id=${user.id}`)
      .then(async (response) => { if (!response.ok) throw new Error("Unable to load your flight schedule."); return response.json(); })
      .then((data) => { if (active) setSchedules(Array.isArray(data) ? data : []); })
      .catch((err) => { if (active) setError(err.message || "Something went wrong."); })
      .finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, [user?.id, user?.type]);

  const rows = useMemo(() => schedules.map((schedule) => ({
    date: formatDate(schedule.date),
    instructor: [schedule.instructor?.first_name, schedule.instructor?.last_name].filter(Boolean).join(" ") || "Not assigned",
    aircraft: schedule.aircraft || "—",
    destination: schedule.destination || "—",
    duration: schedule.duration || "—",
    start: formatTime(schedule.start_time),
    stop: formatTime(schedule.stop_time),
  })), [schedules]);

  const columns = [
    { name: "date", label: "Date", options: { filter: true, sort: true } },
    { name: "instructor", label: "Instructor", options: { filter: true, sort: true } },
    { name: "aircraft", label: "Aircraft", options: { filter: true, sort: true } },
    { name: "destination", label: "Destination", options: { filter: true, sort: true } },
    { name: "duration", label: "Duration", options: { filter: true, sort: true } },
    { name: "start", label: "Start", options: { filter: false, sort: true } },
    { name: "stop", label: "End", options: { filter: false, sort: true } },
  ];
  const options = {
    filterType: "dropdown", responsive: "standard", selectableRows: "none",
    rowsPerPage: 10, rowsPerPageOptions: [5, 10, 15], download: true,
    downloadOptions: { filename: "capital-connect-flight-schedule.csv" },
    print: false, viewColumns: true, elevation: 0,
    textLabels: { body: { noMatch: "No scheduled flights found." } },
  };

  if (!user || user.type !== "Student") return null;
  return (
    <div className="min-h-screen bg-slate-50">
      <StudentNavBar /><StudentSideBar />
      <main className="cc-list-page md:ml-64">
        <header className="cc-list-page__header">
          <div><p className="cc-dashboard__eyebrow">Student portal / Flight schedule</p><h1>My flight schedule</h1><p>View your confirmed training flights and timings.</p></div>
          <div className="cc-booking-limit"><span className="cc-booking-limit__label">Scheduled flights</span><strong>{schedules.length}</strong></div>
        </header>
        {error && <div className="cc-alert cc-alert--error">{error}</div>}
        <section className="cc-panel">
          {loading ? <div className="cc-empty">Loading your flight schedule…</div> : (
            <MUIDataTable title="Scheduled flights" data={rows} columns={columns} options={options} />
          )}
        </section>
      </main>
      <BackTop />
    </div>
  );
};
export default FlightsTable;
