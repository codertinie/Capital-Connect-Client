import React, { useState } from "react";
import { NavLink } from "react-router-dom";
import MenuItems from "./MenuItems.json";
import "../Dashboard.css";

const ToggleButtons = () => {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <div className="cc-mobile-menu">
      <button type="button" className="cc-mobile-menu__trigger" aria-label="Open navigation menu" aria-expanded={isOpen} onClick={() => setIsOpen((open) => !open)}>
        <ion-icon name={isOpen ? "close-outline" : "menu-outline"} />
      </button>
      {isOpen && (
        <>
          <button type="button" className="cc-mobile-menu__scrim" aria-label="Close navigation menu" onClick={() => setIsOpen(false)} />
          <nav className="cc-mobile-menu__panel" aria-label="Student navigation">
            <p>Student workspace</p>
            {MenuItems.studentmenus.map((menu) => (
              <NavLink key={menu.id || menu.link} to={menu.link} onClick={() => setIsOpen(false)}>
                <ion-icon name={menu.icon} /><span>{menu.title}</span>
              </NavLink>
            ))}
          </nav>
        </>
      )}
    </div>
  );
};
export default ToggleButtons;
