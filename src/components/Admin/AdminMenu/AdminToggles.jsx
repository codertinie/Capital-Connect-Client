import React, { useState } from "react";
import { NavLink } from "react-router-dom";
import AdminData from "../AdminData.json";
import "../../Dashboard.css";

const AdminToggles = () => {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <div className="cc-mobile-menu">
      <button type="button" className="cc-mobile-menu__trigger" aria-label="Open admin navigation" aria-expanded={isOpen} onClick={() => setIsOpen((open) => !open)}>
        <ion-icon name={isOpen ? "close-outline" : "menu-outline"} />
      </button>
      {isOpen && (
        <>
          <button type="button" className="cc-mobile-menu__scrim" aria-label="Close navigation menu" onClick={() => setIsOpen(false)} />
          <nav className="cc-mobile-menu__panel" aria-label="Admin navigation">
            <p>Management</p>
            {AdminData.menus.map((menu) => (
              <NavLink key={menu.link} to={menu.link} onClick={() => setIsOpen(false)}>
                <ion-icon name={menu.icon} /><span>{menu.title}</span>
              </NavLink>
            ))}
          </nav>
        </>
      )}
    </div>
  );
};
export default AdminToggles;
