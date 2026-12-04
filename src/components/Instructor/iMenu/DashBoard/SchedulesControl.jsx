import React, { useEffect, useState } from "react";
import { authenticatedFetch } from "../../../../api";
import CompletedFlights from "../bookings-schedules/CompletedFlights";
import MonthlyBook from "../bookings-schedules/MonthlyBook";
import UpcomingFlights from "../bookings-schedules/UpcomingFlights";
import TodayFlights from "../bookings-schedules/TodayFlights";
import "../../../Dashboard.css";

const getUser = () => { try { return JSON.parse(localStorage.getItem("user") || "null"); } catch { return null; } };
const dateKey = (value) => value ? String(value).slice(0, 10) : "";
const localKey = (date) => `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
const formatTime = (value) => {
  if (!value) return "—";
  if (/^\d{1,2}:\d{2}/.test(String(value))) return String(value).slice(0, 5);
  const parsed = new Date(value);
  return Number.isNaN(parsed.getTime()) ? String(value) : parsed.toLocaleTimeString([], { hour: "numeric", minute: "2-digit" });
};

const SchedulesControl = () => {
  const user = getUser();
  const [activeTab, setActiveTab] = useState("today");
  const [bookings, setBookings] = useState([]);
  const [schedules, setSchedules] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!user || user.type !== "Instructor") return;
    let active = true;
    const load = async () => {
      setLoading(true);
      try {
        const [bookingResponse, scheduleResponse] = await Promise.all([
          authenticatedFetch(`/bookings?instructor_id=${user.id}`),
          authenticatedFetch(`/flights_schedules?instructor_id=${user.id}`),
        ]);
        if (!bookingResponse.ok || !scheduleResponse.ok) throw new Error("Unable to load your instructor activity.");
        const [bookingData, scheduleData] = await Promise.all([bookingResponse.json(), scheduleResponse.json()]);
        if (active) {
          setBookings(Array.isArray(bookingData) ? bookingData : []);
          setSchedules(Array.isArray(scheduleData) ? scheduleData : []);
        }
      } catch (err) {
        if (active) setError(err.message || "Something went wrong.");
      } finally {
        if (active) setLoading(false);
      }
    };
    load();
    return () => { active = false; };
  }, [user?.id, user?.type]);

  if (!user || user.type !== "Instructor") return null;

  const now = new Date();
  const todayKey = localKey(now);
  const weekStart = new Date(now);
  weekStart.setDate(now.getDate() - now.getDay());
  const weekEnd = new Date(weekStart);
  weekEnd.setDate(weekStart.getDate() + 6);
  const weekStartKey = localKey(weekStart);
  const weekEndKey = localKey(weekEnd);
  const today = schedules.filter((schedule) => dateKey(schedule.date) === todayKey);
  const weekly = schedules.filter((schedule) => dateKey(schedule.date) >= weekStartKey && dateKey(schedule.date) <= weekEndKey);
  const currentMonthBookings = bookings.filter((booking) => {
    const value = dateKey(booking.date);
    return value && value.slice(0, 7) === todayKey.slice(0, 7);
  });
  const completed = schedules.filter((schedule) => {
    const value = dateKey(schedule.date);
    return value && value.slice(0, 7) === todayKey.slice(0, 7) && value < todayKey;
  });

  return (
    <section className="cc-panel cc-activity-panel">
      <div className="cc-panel__heading">
        <div><h2 className="cc-panel__title">My flights</h2><p className="cc-panel__description">Your assigned sessions and student booking requests.</p></div>
        <span className="cc-activity-date">{now.toLocaleDateString([], { weekday: "long", day: "numeric", month: "long" })}</span>
      </div>
      {error && <div className="cc-alert cc-alert--error">{error}</div>}
      <div className="cc-tabs" role="tablist" aria-label="Instructor flight activity">
        {[
          { id: "today", label: "Today", count: today.length },
          { id: "upcoming", label: "This week", count: weekly.length },
          { id: "bookings", label: "Bookings", count: currentMonthBookings.length },
          { id: "complete", label: "Completed", count: completed.length },
        ].map((tab) => (
          <button key={tab.id} type="button" role="tab" aria-selected={activeTab === tab.id} className={activeTab === tab.id ? "cc-tab active" : "cc-tab"} onClick={() => setActiveTab(tab.id)}>
            {tab.label}<span>{tab.count}</span>
          </button>
        ))}
      </div>
      <div className="cc-tab-content">
        {loading ? <div className="cc-empty">Loading your flight activity…</div> : (
          <>
            {activeTab === "today" && <TodayFlights date={now.toLocaleDateString([], { weekday: "long", day: "numeric", month: "long" })} today={today} subtractHours={formatTime} />}
            {activeTab === "upcoming" && <UpcomingFlights date={now.toLocaleDateString()} weekly={weekly} subtractHours={formatTime} />}
            {activeTab === "bookings" && <MonthlyBook currentMonthBookings={currentMonthBookings} />}
            {activeTab === "complete" && <CompletedFlights completed={completed} subtractHours={formatTime} />}
          </>
        )}
      </div>
    </section>
  );
};
export default SchedulesControl;
