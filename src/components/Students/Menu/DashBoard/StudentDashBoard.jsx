import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { authenticatedFetch } from "../../../../api";
import BackTop from "../../../Admin/BackTop";
import StudentNavBar from "../../StudentNavBar";
import { StudentSideBar } from "../../StudentSideBar";
import StudentAssesment from "../Booking/StudentAssesment";
import StudentBookings from "./StudentBookings";
import StudentProfile from "./StudentProfile";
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

const StudentDashBoard = () => {
  const user = getUser();
  const [schedules, setSchedules] = useState([]);
  const [bookings, setBookings] = useState([]);

  useEffect(() => {
    if (!user || user.type !== "Student") {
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

    load(`/flights_schedules?student_id=${user.id}`, setSchedules);
    load(`/bookings?student_id=${user.id}`, setBookings);
    return () => { active = false; };
  }, [user?.id, user?.type]);

  if (!user || user.type !== "Student") return null;

  const today = new Date();
  const todayKey = localDateKey(today);
  const weekStart = new Date(today);
  weekStart.setDate(today.getDate() - today.getDay());
  const weekEnd = new Date(weekStart);
  weekEnd.setDate(weekStart.getDate() + 6);
  const weekStartKey = localDateKey(weekStart);
  const weekEndKey = localDateKey(weekEnd);
  const upcoming = schedules.filter((flight) => dateKey(flight.date) >= todayKey);
  const thisWeek = schedules.filter((flight) => {
    const date = dateKey(flight.date);
    return date >= weekStartKey && date <= weekEndKey;
  });

  const stats = [
    { label: "My flight schedules", value: schedules.length, icon: "airplane-outline", hint: "All assigned sessions" },
    { label: "Upcoming flights", value: upcoming.length, icon: "calendar-outline", hint: "From today onwards" },
    { label: "This week's flights", value: thisWeek.length, icon: "time-outline", hint: "Scheduled this week" },
    { label: "My bookings", value: bookings.length, icon: "book-outline", hint: "Your flight requests" },
  ];

  return (
    <div>
      <StudentNavBar />
      <StudentSideBar />
      <main className="cc-dashboard md:ml-64">
        <section className="cc-dashboard__welcome">
          <div>
            <p className="cc-dashboard__eyebrow" style={{ color: "rgba(255,255,255,.7)" }}>Student portal</p>
            <h2>Welcome back, {user.first_name || user.username || "Student"}</h2>
            <p>Keep track of your training, bookings and upcoming flights.</p>
          </div>
          <Link className="cc-dashboard__action" to="/bookingflight">
            <ion-icon name="add-circle-outline"></ion-icon> Book a flight
          </Link>
        </section>

        <div className="cc-dashboard__stats" aria-label="Student overview">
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
          <StudentProfile />
          <div className="cc-panel">
            <div className="cc-panel__heading">
              <div>
                <h2 className="cc-panel__title">Training overview</h2>
                <p className="cc-panel__description">Your current activity at a glance</p>
              </div>
            </div>
            <StudentAssesment />
            <div style={{ marginTop: 18 }}>
              <h3 className="cc-panel__title" style={{ marginBottom: 10 }}>Quick links</h3>
              <div className="cc-dashboard__quick-actions">
                <Link to="/flightstable">View flight schedules</Link>
                <Link to="/bookingstable">View my bookings</Link>
                <Link to="/editstudentprofile">Update profile</Link>
                <Link to="/weather">Flight weather</Link>
              </div>
            </div>
          </div>
        </section>

        <section style={{ marginTop: 20 }}>
          <StudentBookings />
        </section>
      </main>
      <BackTop />
    </div>
  );
};

export default StudentDashBoard;
