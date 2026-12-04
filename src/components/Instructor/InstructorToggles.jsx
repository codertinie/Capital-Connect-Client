import React, { useState } from "react";
import { NavLink } from "react-router-dom";
import MenuItems from "../Students/MenuItems.json";
import "../Dashboard.css";

const InstructorToggles = () => {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <div className="cc-mobile-menu">
      <button type="button" className="cc-mobile-menu__trigger" aria-label="Open navigation menu" aria-expanded={isOpen} onClick={() => setIsOpen((open) => !open)}>
        <ion-icon name={isOpen ? "close-outline" : "menu-outline"} />
      </button>
      {isOpen && (
        <>
          <button type="button" className="cc-mobile-menu__scrim" aria-label="Close navigation menu" onClick={() => setIsOpen(false)} />
          <nav className="cc-mobile-menu__panel" aria-label="Instructor navigation">
            <p>Instructor workspace</p>
            {MenuItems.instructoritems.map((item) => (
              <NavLink key={item.id || item.link} to={item.link} onClick={() => setIsOpen(false)}>
                <ion-icon name={item.icon} /><span>{item.title}</span>
              </NavLink>
            ))}
          </nav>
        </>
      )}
    </div>
  );
};
export default InstructorToggles;
