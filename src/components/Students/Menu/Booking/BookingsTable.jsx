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

const BookingsTable = () => {
  const user = getUser();
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!user || user.type !== "Student") { window.location.replace("/"); return; }
    let active = true;
    authenticatedFetch(`/bookings?student_id=${user.id}`)
      .then(async (response) => {
        if (!response.ok) throw new Error("Unable to load your bookings.");
        return response.json();
      })
      .then((data) => { if (active) setBookings(Array.isArray(data) ? data : []); })
      .catch((err) => { if (active) setError(err.message || "Something went wrong."); })
      .finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, [user?.id, user?.type]);

  const rows = useMemo(() => bookings.map((booking) => ({
    date: formatDate(booking.date),
    instructor: [booking.instructor?.first_name, booking.instructor?.last_name].filter(Boolean).join(" ") || "Not assigned",
    aircraft: booking.aircraft || "—",
    destination: booking.destination || "—",
    duration: booking.duration || "—",
  })), [bookings]);

  const columns = [
    { name: "date", label: "Date", options: { filter: true, sort: true } },
    { name: "instructor", label: "Instructor", options: { filter: true, sort: true } },
    { name: "aircraft", label: "Aircraft", options: { filter: true, sort: true } },
    { name: "destination", label: "Destination", options: { filter: true, sort: true } },
    { name: "duration", label: "Duration", options: { filter: true, sort: true } },
  ];
  const options = {
    filterType: "dropdown", responsive: "standard", selectableRows: "none",
    rowsPerPage: 10, rowsPerPageOptions: [5, 10, 15], download: true,
    downloadOptions: { filename: "capital-connect-my-bookings.csv" },
    print: false, viewColumns: true, elevation: 0,
    textLabels: { body: { noMatch: "No booking requests found." } },
  };

  if (!user || user.type !== "Student") return null;
  return (
    <div className="min-h-screen bg-slate-50">
      <StudentNavBar /><StudentSideBar />
      <main className="cc-list-page md:ml-64">
        <header className="cc-list-page__header">
          <div><p className="cc-dashboard__eyebrow">Student portal / Bookings</p><h1>My booking requests</h1><p>Review and track the flight requests you have submitted.</p></div>
          <div className="cc-booking-limit"><span className="cc-booking-limit__label">Total requests</span><strong>{bookings.length}</strong></div>
        </header>
        {error && <div className="cc-alert cc-alert--error">{error}</div>}
        <section className="cc-panel">
          {loading ? <div className="cc-empty">Loading your bookings…</div> : (
            <MUIDataTable title="Booking history" data={rows} columns={columns} options={options} />
          )}
        </section>
      </main>
      <BackTop />
    </div>
  );
};
export default BookingsTable;
