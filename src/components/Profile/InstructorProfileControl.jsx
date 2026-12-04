import React, { useState } from "react";
import InstructorNavBar from "../Instructor/InstructorNavBar";
import { InstructorSideBar } from "../Instructor/InstructorSideBar";
import PersonalInfo from "./PersonalInfo";
import UserImage from "./UserImage";
import UserSecurity from "./UserSecurity";
import "../Dashboard.css";

const tabs = [
  { id: "personalInfo", label: "Personal information", icon: "person-outline" },
  { id: "profilePicture", label: "Profile picture", icon: "image-outline" },
  { id: "accountSecurity", label: "Account security", icon: "shield-checkmark-outline" },
];

const InstructorProfileControl = () => {
  const [activeTab, setActiveTab] = useState("personalInfo");
  return (
    <div className="min-h-screen bg-slate-50">
      <InstructorNavBar /><InstructorSideBar />
      <main className="cc-dashboard md:ml-64">
        <div className="cc-dashboard__heading">
          <div><p className="cc-dashboard__eyebrow">Instructor portal / Account</p><h1 className="cc-dashboard__title">Profile settings</h1><p className="cc-dashboard__subtitle">Manage your personal details and account security.</p></div>
        </div>
        <section className="cc-panel">
          <div className="cc-profile-tabs" role="tablist" aria-label="Profile settings">
            {tabs.map((tab) => (
              <button key={tab.id} type="button" role="tab" aria-selected={activeTab === tab.id} className={activeTab === tab.id ? "cc-profile-tab active" : "cc-profile-tab"} onClick={() => setActiveTab(tab.id)}>
                <ion-icon name={tab.icon} /><span>{tab.label}</span>
              </button>
            ))}
          </div>
          <div className="cc-profile-content">
            {activeTab === "personalInfo" && <PersonalInfo />}
            {activeTab === "profilePicture" && <UserImage />}
            {activeTab === "accountSecurity" && <UserSecurity />}
          </div>
        </section>
      </main>
    </div>
  );
};
export default InstructorProfileControl;
