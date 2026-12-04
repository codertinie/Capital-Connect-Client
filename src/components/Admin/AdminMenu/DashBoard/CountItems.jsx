import React from "react";
import { Link } from "react-router-dom";
import AddUsers from "./AddUsers";
import RecentFlights from "./RecentFlights";
import GraphFirst from "./GrapghFirst";

const CountItems = ({ students = [], instructors = [], bookings = [], schedules = [], todays = [], recents = [], weekly = [], monthly = [] }) => {
  const stats = [
    { label: "Students", value: students.length, icon: "people-outline", hint: "Registered learners" },
    { label: "Instructors", value: instructors.length, icon: "person-outline", hint: "Teaching team" },
    { label: "Bookings", value: bookings.length, icon: "book-outline", hint: "Flight requests" },
    { label: "Flight schedules", value: schedules.length, icon: "calendar-outline", hint: "All scheduled flights" },
  ];

  return (
    <>
      <section className="cc-dashboard__stats" aria-label="Overview statistics">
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
      </section>

      <section className="cc-dashboard__grid">
        <div>
          <div className="cc-panel">
            <div className="cc-panel__heading">
              <div>
                <h2 className="cc-panel__title">Upcoming flights</h2>
                <p className="cc-panel__description">The next scheduled training sessions</p>
              </div>
              <Link className="cc-panel__link" to="/flightshedules">View schedule</Link>
            </div>
            <RecentFlights recents={recents} />
          </div>

          <div className="cc-panel">
            <div className="cc-panel__heading">
              <div>
                <h2 className="cc-panel__title">Quick actions</h2>
                <p className="cc-panel__description">Manage the people using Capital Connect</p>
              </div>
            </div>
            <div className="cc-dashboard__quick-actions">
              <Link to="/liststudents">View students</Link>
              <Link to="/listinstructors">View instructors</Link>
              <Link to="/bookings">Manage bookings</Link>
              <Link to="/flightshedules">Manage schedules</Link>
            </div>
            <div style={{ marginTop: 16 }}><AddUsers /></div>
          </div>
        </div>

        <div>
          <div className="cc-panel">
            <div className="cc-panel__heading">
              <div>
                <h2 className="cc-panel__title">Flight activity</h2>
                <p className="cc-panel__description">Scheduled flights across key periods</p>
              </div>
            </div>
            <div className="grid grid-cols-3 gap-2 mb-4">
              <div className="rounded-lg p-3" style={{ background: "#eef4ff" }}>
                <p className="text-xs text-gray-500">Today</p>
                <p className="text-2xl font-bold" style={{ color: "#174a91" }}>{todays.length}</p>
              </div>
              <div className="rounded-lg p-3" style={{ background: "#f2f6fa" }}>
                <p className="text-xs text-gray-500">This week</p>
                <p className="text-2xl font-bold" style={{ color: "#174a91" }}>{weekly.length}</p>
              </div>
              <div className="rounded-lg p-3" style={{ background: "#f2f6fa" }}>
                <p className="text-xs text-gray-500">This month</p>
                <p className="text-2xl font-bold" style={{ color: "#174a91" }}>{monthly.length}</p>
              </div>
            </div>
            <GraphFirst todays={todays} weekly={weekly} monthly={monthly} />
          </div>
        </div>
      </section>
    </>
  );
};

export default CountItems;
