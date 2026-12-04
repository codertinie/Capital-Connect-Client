import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { authenticatedFetch } from "../../api";
import InstructorToggles from "./InstructorToggles";

const getUser = () => { try { return JSON.parse(localStorage.getItem("user") || "null"); } catch { return null; } };
const localDate = () => {
  const now = new Date();
  return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(now.getDate()).padStart(2, "0")}`;
};

const InstructorNavBar = () => {
  const user = getUser();
  const [schedules, setSchedules] = useState([]);
  const [menuOpen, setMenuOpen] = useState(false);
  const [notificationsOpen, setNotificationsOpen] = useState(false);

  useEffect(() => {
    if (!user || user.type !== "Instructor") { window.location.replace("/"); return; }
    let active = true;
    authenticatedFetch(`/flights_schedules?instructor_id=${user.id}`)
      .then(async (response) => { if (!response.ok) throw new Error("Unable to load notifications"); return response.json(); })
      .then((data) => { if (active) setSchedules(Array.isArray(data) ? data : []); })
      .catch(() => { if (active) setSchedules([]); });
    return () => { active = false; };
  }, [user?.id, user?.type]);

  if (!user || user.type !== "Instructor") return null;
  const todayCount = schedules.filter((schedule) => String(schedule.date).slice(0, 10) === localDate()).length;
  const logout = () => {
    localStorage.removeItem("jwt");
    localStorage.removeItem("user");
    window.location.replace("/");
  };

  return (
    <header className="cc-topbar">
      <div className="cc-topbar__inner">
        <InstructorToggles />
        <Link to="/instructordashboard" className="cc-topbar__brand" aria-label="Capital Connect instructor dashboard">
          <img src="https://capitalconnectaviation.com/wp-content/uploads/2021/10/ccalogo-1024x304.png" alt="Capital Connect" />
        </Link>
        <div className="cc-topbar__spacer" />
        <div className="cc-topbar__menu">
          <button type="button" className="cc-topbar__icon" aria-label="Notifications" onClick={() => setNotificationsOpen((open) => !open)}>
            <ion-icon name="notifications-outline" />
            {todayCount > 0 && <span className="cc-topbar__dot" />}
          </button>
          {notificationsOpen && (
            <div className="cc-topbar__dropdown cc-topbar__notifications">
              <strong>Notifications</strong>
              {todayCount ? <Link to="/iflightstable">{`You have ${todayCount} assigned flight(s) today.`}</Link> : <p>No flights assigned for today.</p>}
            </div>
          )}
        </div>
        <div className="cc-topbar__menu">
          <button type="button" className="cc-topbar__user" onClick={() => setMenuOpen((open) => !open)}>
            <span className="cc-topbar__avatar">{(user.first_name || user.username || "I").charAt(0).toUpperCase()}</span>
            <span className="cc-topbar__username">{user.username || user.first_name || "Instructor"}</span>
            <ion-icon name="chevron-down-outline" />
          </button>
          {menuOpen && (
            <div className="cc-topbar__dropdown">
              <Link to="/instructordashboard" onClick={() => setMenuOpen(false)}>Dashboard</Link>
              <Link to="/editinstructorprofile" onClick={() => setMenuOpen(false)}>Edit profile</Link>
              <button type="button" onClick={logout}>Sign out</button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};
export default InstructorNavBar;
