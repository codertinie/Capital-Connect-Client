import React, { useEffect, useMemo, useState } from "react";
import { authenticatedFetch } from "../../../../api";
import MUIDataTable from "mui-datatables";
import "../../../Dashboard.css";

const formatDate = (value) => {
  if (!value) return "—";
  const parsed = new Date(`${String(value).slice(0, 10)}T00:00:00`);
  return Number.isNaN(parsed.getTime()) ? value : parsed.toLocaleDateString([], { day: "numeric", month: "short", year: "numeric" });
};
const formatTime = (value) => {
  if (!value) return "—";
  if (/^\d{1,2}:\d{2}/.test(String(value))) return String(value).slice(0, 5);
  const parsed = new Date(value);
  return Number.isNaN(parsed.getTime()) ? value : parsed.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
};

const MySchedules = () => {
  let user = null;
  try { user = JSON.parse(localStorage.getItem("user") || "null"); } catch { user = null; }
  const [schedules, setSchedules] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!user || user.type !== "Instructor") return;
    let active = true;
    authenticatedFetch(`/flights_schedules?instructor_id=${user.id}`)
      .then(async (response) => { if (!response.ok) throw new Error("Unable to load your schedule."); return response.json(); })
      .then((data) => { if (active) setSchedules(Array.isArray(data) ? data : []); })
      .catch((err) => { if (active) setError(err.message || "Something went wrong."); })
      .finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, [user?.id, user?.type]);

  const rows = useMemo(() => schedules.map((schedule) => ({
    date: formatDate(schedule.date),
    student: [schedule.student?.first_name, schedule.student?.last_name].filter(Boolean).join(" ") || "Student not assigned",
    aircraft: schedule.aircraft || "—",
    destination: schedule.destination || "—",
    duration: schedule.duration || "—",
    start: formatTime(schedule.start_time || schedule.time),
    end: formatTime(schedule.stop_time),
  })), [schedules]);

  const columns = [
    { name: "date", label: "Date", options: { filter: true, sort: true } },
    { name: "start", label: "Start", options: { filter: false, sort: true } },
    { name: "end", label: "End", options: { filter: false, sort: true } },
    { name: "student", label: "Student", options: { filter: true, sort: true } },
    { name: "aircraft", label: "Aircraft", options: { filter: true, sort: true } },
    { name: "destination", label: "Destination", options: { filter: true, sort: true } },
    { name: "duration", label: "Duration", options: { filter: true, sort: true } },
  ];
  const options = {
    filterType: "dropdown", responsive: "standard", selectableRows: "none",
    rowsPerPage: 10, rowsPerPageOptions: [5, 10, 15], download: true,
    downloadOptions: { filename: "capital-connect-my-schedule.csv" },
    print: false, viewColumns: true, elevation: 0,
    textLabels: { body: { noMatch: "No flights have been assigned to you yet." } },
  };

  return (
    <section className="cc-panel">
      <div className="cc-panel__heading">
        <div><h2 className="cc-panel__title">My assigned flights</h2><p className="cc-panel__description">Your complete flight schedule.</p></div>
        <span className="cc-booking-limit"><span className="cc-booking-limit__label">Total flights</span><strong>{schedules.length}</strong></span>
      </div>
      {error && <div className="cc-alert cc-alert--error">{error}</div>}
      {loading ? <div className="cc-empty">Loading your schedule…</div> : <MUIDataTable title="Flight schedule" data={rows} columns={columns} options={options} />}
    </section>
  );
};
export default MySchedules;
