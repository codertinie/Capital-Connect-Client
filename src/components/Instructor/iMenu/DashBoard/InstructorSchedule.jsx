import React from "react";
import InstructorNavBar from "../../InstructorNavBar";
import { InstructorSideBar } from "../../InstructorSideBar";
import MySchedules from "./MySchedules";
import "../../../Dashboard.css";

const InstructorSchedule = () => {
  let user = null;
  try { user = JSON.parse(localStorage.getItem("user") || "null"); } catch { user = null; }
  if (!user || user.type !== "Instructor") {
    window.location.replace("/");
    return null;
  }

  return (
    <div className="min-h-screen bg-slate-50">
      <InstructorNavBar />
      <InstructorSideBar />
      <main className="cc-list-page md:ml-64">
        <header className="cc-list-page__header">
          <div><p className="cc-dashboard__eyebrow">Instructor portal / Schedule</p><h1>Flight schedule</h1><p>See your assigned training sessions, students and flight timings.</p></div>
        </header>
        <MySchedules />
      </main>
    </div>
  );
};
export default InstructorSchedule;
