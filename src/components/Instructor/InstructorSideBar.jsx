import React from "react";
import { Link } from "react-router-dom";
import MenuItems from "../Students/MenuItems.json";


export const InstructorSideBar = () => {
  // to access the user object in a different component
  const user = JSON.parse(localStorage.getItem('user'));
  const fullName = `${user.first_name} ${user.last_name}`;

  const { items } = MenuItems;

  //return to login if user not found or not an instructor
  if (!user || user.type !== "Instructor") {
    window.location.href = "/";
    return null;
  }


  return (
    <div
      className="fixed top-16 transition-all overflow-hidden left-0 w-64 bg-white border-r border-gray-200 bottom-0 sidebar-collapse z-40 hidden sm:block"
      id="sidebar"
    >

      <Link to="/" className="p-4 flex items-center gap-4 hover:bg-blue-50">
        <img
          src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT1n-NbIQ4c21T-zArgyHZR04jQSSInAtT1Og&usqp=CAU"
          className="w-16 aspect-square object-cover rounded"
          alt=""
        />
        <div className="whitespace-nowrap sidebar-user-profile">
          <h3 className="text-lg font-semibold mb-1">{fullName}</h3>
          <span className="py-1 px-2 rounded-full bg-blue-900 text-white text-sm font-medium">
            Aviation Instructor
          </span>
        </div>
      </Link>
      <div className="py-4 h-full bg-pl1-image animate-slide-slow bg-cover">
        <span className="text-3xl font-bold text-black uppercase ml-4 inline-block mb-2 ">
          Menu
        </span>
        <ul className="space-y-8 ">
          {items.map((item, index) => (
            <li key={index}>
              <Link to={item.link} className="text-black text-1xl font-bold hover:bg-white hover:text-lg hover:pr-24 hover:py-4 w-full hover:text-blue-500">
                <ion-icon name={item.icon}></ion-icon>
                {' '}
                {item.title}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};
