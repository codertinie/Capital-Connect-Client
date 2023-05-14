import React from "react";
import { Link } from "react-router-dom";
import AdminData from "./AdminData.json";
import AdminToggles from "./AdminMenu/AdminToggles";
const Navbar = () => {
  const { menus } = AdminData;

  return (
    <>
      <nav class="flex   sticky top-0 z-40 bg-white justify-between p-4 border-b-2 border-blue-900">
        <AdminToggles  />
        <div class="flex items-center flex-shrink-0 text-white mr-6">
         <a href="admin">
         <img
            class="h-8 "
            src="https://capitalconnectaviation.com/wp-content/uploads/2021/10/ccalogo-1024x304.png"
            alt="Your Company Logo"
          />
         </a>
        </div>
        <div>
            <a
              href="/"
              class="inline-block text-sm px-4 py-2 leading-none border rounded text-blue-900 border-blue-900
               hover:border-transparent hover:text-gray-800 hover:bg-white mt-2 lg:mt-0"
            >
              Logout
            </a>
          </div>


      </nav>

      {/* SideBar */}

      <div
      className="fixed top-16 transition-all overflow-hidden left-0 w-64 bg-white border-r
       border-gray-200 bottom-0 sidebar-collapse z-40 hidden sm:block"
      id="sidebar"
    >
      <Link to="/" className="p-4 flex items-center gap-4 hover:bg-blue-50">
        <img
          src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT1n-NbIQ4c21T-zArgyHZR04jQSSInAtT1Og&usqp=CAU"
          className="w-16 aspect-square object-cover rounded"
          alt=""
        />
        <div className="whitespace-nowrap sidebar-user-profile">
          <h3 className="text-lg font-semibold mb-1">Admin Oops</h3>
          <span className="py-1 px-2 rounded-full bg-blue-900 text-white text-sm font-medium">
            CAPITAL CONNECT
          </span>
        </div>
      </Link>
      <div className="py-4 h-full bg-pl1-image bg-cover animate-slide-slow">
        <span className="text-3xl font-bold text-black uppercase ml-4 inline-block mb-2 ">
          Menu
        </span>
        <ul className="space-y-8 ">
          {menus.map((menu, index) => (
            <li key={index}>
              <Link to={menu.link} className="text-black text-1xl font-bold hover:bg-white hover:text-lg hover:pr-16 hover:py-4 w-full hover:text-blue-500">
                <ion-icon name={menu.icon}></ion-icon>
                {' '}
                {menu.title}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </div>
    </>
  );
};

export default Navbar;
