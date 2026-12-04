import React, { useState } from "react";
import StudentNavBar from "../Students/StudentNavBar";
import { StudentSideBar } from "../Students/StudentSideBar";
import PersonalInfo from "./PersonalInfo";
import UserImage from "./UserImage";
import UserSecurity from "./UserSecurity";
import "../Dashboard.css";

const tabs = [
  { id: "personalInfo", label: "Personal information", icon: "person-outline" },
  { id: "profilePicture", label: "Profile picture", icon: "image-outline" },
  { id: "accountSecurity", label: "Account security", icon: "shield-checkmark-outline" },
];

const StudentProfileControl = () => {
  const [activeTab, setActiveTab] = useState("personalInfo");
  return (
    <div className="min-h-screen bg-slate-50">
      <StudentNavBar /><StudentSideBar />
      <main className="cc-dashboard md:ml-64">
        <div className="cc-dashboard__heading">
          <div><p className="cc-dashboard__eyebrow">Student portal / Account</p><h1 className="cc-dashboard__title">Profile settings</h1><p className="cc-dashboard__subtitle">Keep your personal details and account information up to date.</p></div>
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
export default StudentProfileControl;
