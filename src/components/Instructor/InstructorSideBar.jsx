import React from "react";
import { NavLink } from "react-router-dom";
import MenuItems from "../Students/MenuItems.json";
import "../Dashboard.css";

export const InstructorSideBar = () => {
  let user = null;
  try { user = JSON.parse(localStorage.getItem("user") || "null"); } catch { user = null; }
  if (!user || user.type !== "Instructor") return null;

  const fullName = [user.first_name, user.last_name].filter(Boolean).join(" ") || user.username || "Instructor";
  return (
    <aside className="cc-sidebar" aria-label="Instructor navigation">
      <div className="cc-sidebar__profile">
        <span className="cc-sidebar__avatar">{fullName.charAt(0).toUpperCase()}</span>
        <div className="cc-sidebar__identity">
          <strong>{fullName}</strong>
          <span>AVIATION INSTRUCTOR</span>
        </div>
      </div>
      <p className="cc-sidebar__label">Workspace</p>
      <nav className="cc-sidebar__links">
        {MenuItems.instructoritems.map((item) => (
          <NavLink key={item.id || item.link} to={item.link} className={({ isActive }) => isActive ? "cc-sidebar__link active" : "cc-sidebar__link"}>
            <ion-icon name={item.icon} />
            <span>{item.title}</span>
          </NavLink>
        ))}
      </nav>
      <div className="cc-sidebar__footer">Capital Connect <span>Flight training portal</span></div>
    </aside>
  );
};
