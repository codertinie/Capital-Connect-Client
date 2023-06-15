import React, {useState} from "react";
import { Link } from "react-router-dom";
import MenuItems from "./MenuItems.json";

export const StudentSideBar = () => {
  const [isCollapsed, setIsCollapsed] = useState(false);
  // to access the user object in a different component
  const user = JSON.parse(localStorage.getItem('user'));
  const fullName = `${user.first_name} ${user.last_name}`;

  const { menus } = MenuItems;

  // console.log(fullName)

  //return to login if user not found or not a student
  if (!user || user.type !== "Student") {
    window.location.href = "/";
    return null;
  }


  const handleToggle = () => {
    setIsCollapsed(!isCollapsed);
  };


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
            Aviation Student
          </span>
        </div>
      </Link>
      <div className="py-4 h-full bg-pl1-image bg-cover animate-slide-slow ">
        <span className="text-3xl font-bold text-black uppercase ml-4 inline-block mb-2 ">
          Menu
        </span>
        {/* <button onClick={handleToggle} className=" p-4 bg-white rounded-full text-gray-500 hover:text-gray-700">
        <ion-icon name={isCollapsed ? 'menu-outline' : 'close-outline'}></ion-icon>
      </button> */}
        <ul className="space-y-8  ">
          {menus.map((menu, index) => (

              <Link to={menu.link} className="text-black text-1xl font-bold  hover:text-lg hover:pr-24  hover:text-blue-500">
                <li className="w-full hover:bg-white hover:py-4 p-4  " key={index}>
                <ion-icon name={menu.icon}></ion-icon>
                {' '}
                {menu.title}
                </li>

              </Link>

          ))}
        </ul>
      </div>

    </div>
  );
};
