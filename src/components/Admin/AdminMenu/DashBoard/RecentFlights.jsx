import React from "react";

const RecentFlights = ({ recents = [] }) => {
  if (!recents.length) {
    return <div className="cc-empty">No upcoming flights have been scheduled yet.</div>;
  }

  return (
    <div className="cc-table-wrap">
      <table className="cc-table">
        <thead>
          <tr>
            <th>Date</th>
            <th>Student</th>
            <th>Instructor</th>
            <th>Aircraft</th>
            <th>Time</th>
          </tr>
        </thead>
        <tbody>
          {recents.map((flight, index) => (
            <tr key={flight.id || `${flight.date}-${flight.aircraft}-${index}`}>
              <td>{flight.date ? new Date(`${flight.date}T00:00:00`).toLocaleDateString([], { day: "numeric", month: "short" }) : "—"}</td>
              <td>{flight.student || "Unassigned"}</td>
              <td>{flight.instructor || "Unassigned"}</td>
              <td>{flight.aircraft}</td>
              <td>{flight.startTime}{flight.stopTime && flight.stopTime !== "—" ? ` – ${flight.stopTime}` : ""}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default RecentFlights;
