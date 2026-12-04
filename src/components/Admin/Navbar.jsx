import React, { useEffect } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import AdminData from "./AdminData.json";
import AdminToggles from "./AdminMenu/AdminToggles";
import "../Dashboard.css";

const Navbar = () => {
  const navigate = useNavigate();
  useEffect(() => {
    let user = null;
    try { user = JSON.parse(localStorage.getItem("user") || "null"); } catch { user = null; }
    if (!user || user.type !== "Admin" || !localStorage.getItem("jwt")) {
      navigate("/", { replace: true });
    }
  }, [navigate]);
  const logout = () => {
    localStorage.removeItem("jwt");
    localStorage.removeItem("user");
    navigate("/", { replace: true });
  };

  return (
    <header className="cc-topbar">
      <div className="cc-topbar__inner">
        <AdminToggles />
        <NavLink to="/admindashboard" className="cc-topbar__brand" aria-label="Capital Connect admin dashboard">
          <img src="https://capitalconnectaviation.com/wp-content/uploads/2021/10/ccalogo-1024x304.png" alt="Capital Connect" />
        </NavLink>
        <div className="cc-topbar__spacer" />
        <span className="cc-admin-role">ADMINISTRATOR</span>
        <button type="button" className="cc-signout" onClick={logout}>
          <ion-icon name="log-out-outline" /> <span>Sign out</span>
        </button>
      </div>
      <aside className="cc-sidebar" aria-label="Admin navigation">
        <div className="cc-sidebar__profile">
          <span className="cc-sidebar__avatar"><ion-icon name="shield-checkmark-outline" /></span>
          <div className="cc-sidebar__identity"><strong>Administrator</strong><span>CAPITAL CONNECT</span></div>
        </div>
        <p className="cc-sidebar__label">Management</p>
        <nav className="cc-sidebar__links">
          {AdminData.menus.map((menu) => (
            <NavLink key={menu.link} to={menu.link} className={({ isActive }) => isActive ? "cc-sidebar__link active" : "cc-sidebar__link"}>
              <ion-icon name={menu.icon} /><span>{menu.title}</span>
            </NavLink>
          ))}
        </nav>
        <div className="cc-sidebar__footer">Capital Connect <span>Administration portal</span></div>
      </aside>
    </header>
  );
};
export default Navbar;
