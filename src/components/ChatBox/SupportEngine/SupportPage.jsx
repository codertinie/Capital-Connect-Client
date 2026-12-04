import React from "react";
import StudentNavBar from "../../Students/StudentNavBar";
import { StudentSideBar } from "../../Students/StudentSideBar";
import InstructorNavBar from "../../Instructor/InstructorNavBar";
import { InstructorSideBar } from "../../Instructor/InstructorSideBar";
import SupportEngine from "./SupportEngine";
import "../../Dashboard.css";

const SupportPage = () => {
  let user = null;
  try { user = JSON.parse(localStorage.getItem("user") || "null"); } catch { user = null; }
  if (!user || !["Student", "Instructor"].includes(user.type)) {
    window.location.replace("/");
    return null;
  }

  return (
    <div className="min-h-screen bg-slate-50">
      {user.type === "Student" ? <><StudentNavBar /><StudentSideBar /></> : <><InstructorNavBar /><InstructorSideBar /></>}
      <main className="cc-list-page md:ml-64">
        <header className="cc-list-page__header">
          <div><p className="cc-dashboard__eyebrow">{user.type} portal / Assistance</p><h1>Help & support</h1><p>Chat with the support team if you need help using Capital Connect.</p></div>
        </header>
        <section className="cc-panel cc-support-panel">
          <h2 className="cc-panel__title">How can we help?</h2>
          <p className="cc-panel__description">Open the support chat to send your question to the team.</p>
          <SupportEngine />
        </section>
      </main>
    </div>
  );
};
export default SupportPage;
