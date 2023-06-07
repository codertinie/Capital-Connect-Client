import React, { useState } from "react";
import { Link } from "react-router-dom";
import MenuItems from "./MenuItems.json";

const ToggleButtons = () => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  return (
    <div className="fixed h-full inset-0 md:hidden">
      <button
        onClick={toggleMenu}
        className="inline-flex items-center justify-center text-4xl text-blue-900  focus:ring-offset-blue-900 focus:ring-white"
      >
        <ion-icon name="menu-sharp"></ion-icon>
      </button>
      {isOpen && (
        <div className="fixed  flex items-center w-full justify-center">
          <div className="w-full bg-pl1-image bg-cover space-y-4 text-black">
            <h1 className="px-4 font-medium text-black pt-4">Menu</h1>
            {MenuItems.menus.map((menu, index) => (
              <div key={index} className="flex h-full">
                <Link
                  to={menu.link}
                  className="flex items-center w-full p-4 text-sm font-light hover:bg-white hover:text-lg hover:text-blue-500"
                >
                  <ion-icon name={menu.icon} className="mr-2"></ion-icon>
                  <span className="ml-2">{menu.title}</span>
                </Link>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default ToggleButtons;
