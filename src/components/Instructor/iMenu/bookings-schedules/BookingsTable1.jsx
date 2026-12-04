import React, { useEffect, useMemo, useState } from "react";
import MUIDataTable from "mui-datatables";
import { authenticatedFetch } from "../../../../api";
import BackTop from "../../../Admin/BackTop";
import InstructorNavBar from "../../InstructorNavBar";
import { InstructorSideBar } from "../../InstructorSideBar";
import "../../../Dashboard.css";

const getUser = () => { try { return JSON.parse(localStorage.getItem("user") || "null"); } catch { return null; } };
const formatDate = (value) => {
  if (!value) return "—";
  const date = new Date(`${String(value).slice(0, 10)}T00:00:00`);
  return Number.isNaN(date.getTime()) ? value : date.toLocaleDateString(undefined, { day: "numeric", month: "short", year: "numeric" });
};

const BookingsTable1 = () => {
  const user = getUser();
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!user || user.type !== "Instructor") { window.location.replace("/"); return; }
    let active = true;
    authenticatedFetch(`/bookings?instructor_id=${user.id}`)
      .then(async (response) => { if (!response.ok) throw new Error("Unable to load your assigned booking requests."); return response.json(); })
      .then((data) => { if (active) setBookings(Array.isArray(data) ? data : []); })
      .catch((err) => { if (active) setError(err.message || "Something went wrong."); })
      .finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, [user?.id, user?.type]);

  const rows = useMemo(() => bookings.map((booking) => ({
    date: formatDate(booking.date),
    student: [booking.student?.first_name, booking.student?.last_name].filter(Boolean).join(" ") || "Student not assigned",
    aircraft: booking.aircraft || "—",
    destination: booking.destination || "—",
    duration: booking.duration || "—",
  })), [bookings]);

  const columns = [
    { name: "date", label: "Date", options: { filter: true, sort: true } },
    { name: "student", label: "Student", options: { filter: true, sort: true } },
    { name: "aircraft", label: "Aircraft", options: { filter: true, sort: true } },
    { name: "destination", label: "Destination", options: { filter: true, sort: true } },
    { name: "duration", label: "Duration", options: { filter: true, sort: true } },
  ];
  const options = {
    filterType: "dropdown", responsive: "standard", selectableRows: "none",
    rowsPerPage: 10, rowsPerPageOptions: [5, 10, 15], download: true,
    downloadOptions: { filename: "capital-connect-instructor-bookings.csv" },
    print: false, viewColumns: true, elevation: 0,
    textLabels: { body: { noMatch: "No booking requests assigned to you." } },
  };

  if (!user || user.type !== "Instructor") return null;
  return (
    <div className="min-h-screen bg-slate-50">
      <InstructorNavBar /><InstructorSideBar />
      <main className="cc-list-page md:ml-64">
        <header className="cc-list-page__header">
          <div><p className="cc-dashboard__eyebrow">Instructor portal / Bookings</p><h1>Assigned booking requests</h1><p>Review student requests assigned to you.</p></div>
          <div className="cc-booking-limit"><span className="cc-booking-limit__label">Total requests</span><strong>{bookings.length}</strong></div>
        </header>
        {error && <div className="cc-alert cc-alert--error">{error}</div>}
        <section className="cc-panel">
          {loading ? <div className="cc-empty">Loading booking requests…</div> : (
            <MUIDataTable title="Student booking requests" data={rows} columns={columns} options={options} />
          )}
        </section>
      </main>
      <BackTop />
    </div>
  );
};
export default BookingsTable1;
