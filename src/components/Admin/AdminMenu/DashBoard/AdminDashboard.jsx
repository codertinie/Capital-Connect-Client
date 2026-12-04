import React, { useEffect, useState } from "react";
import { authenticatedFetch } from "../../../../api";
import Navbar from "../../Navbar";
import CountItems from "./CountItems";
import BackTop from "../../BackTop";
import "../../../Dashboard.css";

const safeName = (person) => {
  if (!person) return "Unassigned";
  return [person.first_name, person.last_name].filter(Boolean).join(" ") || person.username || "—";
};

const formatTime = (value) => {
  if (!value) return "—";
  const parsed = new Date(value);
  if (Number.isNaN(parsed.getTime())) return String(value).slice(0, 5);
  return parsed.toLocaleTimeString([], { hour: "numeric", minute: "2-digit" });
};

const dateAtMidnight = (value) => {
  if (!value) return null;
  const parts = String(value).slice(0, 10).split("-").map(Number);
  if (parts.length !== 3 || parts.some(Number.isNaN)) return null;
  return new Date(parts[0], parts[1] - 1, parts[2]);
};

const AdminDashboard = () => {
  const [students, setStudents] = useState([]);
  const [instructors, setInstructors] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [schedules, setSchedules] = useState([]);

  useEffect(() => {
    let active = true;
    const load = async (path, setter) => {
      try {
        const response = await authenticatedFetch(path);
        if (!response.ok) throw new Error(`Request failed: ${path}`);
        const data = await response.json();
        if (active) setter(Array.isArray(data) ? data : []);
      } catch (error) {
        console.error(error);
        if (active) setter([]);
      }
    };

    load("/students", setStudents);
    load("/instructors", setInstructors);
    load("/bookings", setBookings);
    load("/flights_schedules", setSchedules);

    return () => { active = false; };
  }, []);

  const studentRows = students.map((student) => ({
    id: student.id,
    name: safeName(student),
    email: student.email || "—",
    gender: student.gender || "—",
    phone_number: student.phone_number || "—",
  }));

  const instructorRows = instructors.map((instructor) => ({
    id: instructor.id,
    name: safeName(instructor),
    email: instructor.email || "—",
    gender: instructor.gender || "—",
  }));

  const bookingRows = bookings.map((booking) => ({
    id: booking.id,
    date: booking.date,
    student: safeName(booking.student),
    aircraft: booking.aircraft || "—",
    instructor: safeName(booking.instructor),
    destination: booking.destination || "—",
    duration: booking.duration || "—",
  }));

  const scheduleRows = schedules.map((schedule) => ({
    id: schedule.id,
    date: schedule.date,
    student: safeName(schedule.student),
    aircraft: schedule.aircraft || "—",
    instructor: safeName(schedule.instructor),
    destination: schedule.destination || "—",
    duration: schedule.duration || "—",
    startTime: formatTime(schedule.start_time || schedule.time),
    stopTime: formatTime(schedule.stop_time),
  }));

  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const weekStart = new Date(today);
  weekStart.setDate(today.getDate() - today.getDay());
  const weekEnd = new Date(weekStart);
  weekEnd.setDate(weekStart.getDate() + 6);
  const monthStart = new Date(today.getFullYear(), today.getMonth(), 1);

  const todaySchedules = scheduleRows.filter((item) => {
    const date = dateAtMidnight(item.date);
    return date && date.getTime() === today.getTime();
  });
  const weeklyFlights = scheduleRows.filter((item) => {
    const date = dateAtMidnight(item.date);
    return date && date >= weekStart && date <= weekEnd;
  });
  const monthlyFlights = scheduleRows.filter((item) => {
    const date = dateAtMidnight(item.date);
    return date && date >= monthStart && date.getMonth() === today.getMonth();
  });
  const upcomingFlights = scheduleRows
    .filter((item) => {
      const date = dateAtMidnight(item.date);
      return date && date >= today;
    })
    .sort((a, b) => {
      const dateDifference = dateAtMidnight(a.date) - dateAtMidnight(b.date);
      return dateDifference || String(a.startTime).localeCompare(String(b.startTime));
    })
    .slice(0, 8);

  return (
    <div>
      <Navbar />
      <main className="cc-dashboard md:ml-64">
        <div className="cc-dashboard__heading">
          <div>
            <p className="cc-dashboard__eyebrow">Capital Connect / Overview</p>
            <h1 className="cc-dashboard__title">Admin Dashboard</h1>
            <p className="cc-dashboard__subtitle">A quick view of your flight training activity.</p>
          </div>
          <p className="cc-dashboard__date">{today.toLocaleDateString([], { weekday: "long", day: "numeric", month: "long", year: "numeric" })}</p>
        </div>
        <CountItems
          students={studentRows}
          instructors={instructorRows}
          bookings={bookingRows}
          schedules={scheduleRows}
          todays={todaySchedules}
          recents={upcomingFlights}
          weekly={weeklyFlights}
          monthly={monthlyFlights}
        />
      </main>
      <BackTop />
    </div>
  );
};

export default AdminDashboard;
