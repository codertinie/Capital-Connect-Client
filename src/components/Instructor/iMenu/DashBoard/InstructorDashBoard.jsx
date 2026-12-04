import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { authenticatedFetch } from "../../../../api";
import InstructorNavBar from "../../InstructorNavBar";
import { InstructorSideBar } from "../../InstructorSideBar";
import GeneralAssesment from "../bookings-schedules/GeneralAssesment";
import SchedulesControl from "./SchedulesControl";
import InstructorProfile from "./InstructorProfile";
import "../../../Dashboard.css";

const getUser = () => {
  try { return JSON.parse(localStorage.getItem("user") || "null"); }
  catch { return null; }
};

const dateKey = (value) => value ? String(value).slice(0, 10) : "";
const localDateKey = (date) => {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
};

const InstructorDashBoard = () => {
  const user = getUser();
  const [schedules, setSchedules] = useState([]);
  const [bookings, setBookings] = useState([]);

  useEffect(() => {
    if (!user || user.type !== "Instructor") {
      window.location.href = "/";
      return;
    }

    let active = true;
    const load = async (path, setter) => {
      try {
        const response = await authenticatedFetch(path);
        if (!response.ok) throw new Error(`Unable to load ${path}`);
        const data = await response.json();
        if (active) setter(Array.isArray(data) ? data : []);
      } catch (error) {
        console.error(error);
        if (active) setter([]);
      }
    };

    load(`/flights_schedules?instructor_id=${user.id}`, setSchedules);
    load(`/bookings?instructor_id=${user.id}`, setBookings);
    return () => { active = false; };
  }, [user?.id, user?.type]);

  if (!user || user.type !== "Instructor") return null;

  const today = new Date();
  const todayKey = localDateKey(today);
  const weekStart = new Date(today);
  weekStart.setDate(today.getDate() - today.getDay());
  const weekEnd = new Date(weekStart);
  weekEnd.setDate(weekStart.getDate() + 6);
  const weekStartKey = localDateKey(weekStart);
  const weekEndKey = localDateKey(weekEnd);
  const todayFlights = schedules.filter((flight) => dateKey(flight.date) === todayKey);
  const upcoming = schedules.filter((flight) => dateKey(flight.date) >= todayKey);
  const thisWeek = schedules.filter((flight) => {
    const date = dateKey(flight.date);
    return date >= weekStartKey && date <= weekEndKey;
  });

  const stats = [
    { label: "Assigned flights", value: schedules.length, icon: "airplane-outline", hint: "All your flight sessions" },
    { label: "Today's flights", value: todayFlights.length, icon: "today-outline", hint: "Scheduled for today" },
    { label: "This week's flights", value: thisWeek.length, icon: "calendar-outline", hint: "Across this week" },
    { label: "Bookings", value: bookings.length, icon: "book-outline", hint: "Assigned booking requests" },
  ];

  return (
    <div>
      <InstructorNavBar />
      <InstructorSideBar />
      <main className="cc-dashboard md:ml-64">
        <section className="cc-dashboard__welcome">
          <div>
            <p className="cc-dashboard__eyebrow" style={{ color: "rgba(255,255,255,.7)" }}>Instructor portal</p>
            <h2>Welcome back, {user.first_name || user.username || "Instructor"}</h2>
            <p>Review your flight schedule and keep your training sessions organised.</p>
          </div>
          <Link className="cc-dashboard__action" to="/flightschedule">
            <ion-icon name="calendar-outline"></ion-icon> Manage schedule
          </Link>
        </section>

        <div className="cc-dashboard__stats" aria-label="Instructor overview">
          {stats.map((stat) => (
            <article className="cc-stat" key={stat.label}>
              <div className="cc-stat__icon"><ion-icon name={stat.icon}></ion-icon></div>
              <div>
                <p className="cc-stat__label">{stat.label}</p>
                <p className="cc-stat__value">{stat.value}</p>
                <p className="cc-stat__hint">{stat.hint}</p>
              </div>
            </article>
          ))}
        </div>

        <section className="cc-dashboard__content">
          <InstructorProfile />
          <div className="cc-panel">
            <div className="cc-panel__heading">
              <div>
                <h2 className="cc-panel__title">Training overview</h2>
                <p className="cc-panel__description">A snapshot of your teaching activity</p>
              </div>
            </div>
            <GeneralAssesment />
            <div style={{ marginTop: 18 }}>
              <h3 className="cc-panel__title" style={{ marginBottom: 10 }}>Quick links</h3>
              <div className="cc-dashboard__quick-actions">
                <Link to="/iflightstable">View my flights</Link>
                <Link to="/ibookingstable">View bookings</Link>
                <Link to="/flightschedule">Create a schedule</Link>
                <Link to="/editinstructorprofile">Update profile</Link>
              </div>
            </div>
          </div>
        </section>

        <section style={{ marginTop: 20 }}>
          <SchedulesControl />
        </section>
      </main>
    </div>
  );
};

export default InstructorDashBoard;
