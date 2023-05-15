import React, { useState } from "react";
import { Link } from "react-router-dom";
import MenuItems from "../Students/MenuItems.json";

const InstructorToggles = () => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  return (
    <div className="relative  md:hidden">
      <button
        onClick={toggleMenu}
        className="inline-flex items-center justify-center text-4xl text-blue-900 rounded-md hover:bg-blue-500 focus:ring-offset-blue-900 focus:ring-white"
      >
        <ion-icon name="menu-sharp"></ion-icon>
      </button>
      {isOpen && (
        <div className="fixed">
          <div className="w-full bg-blue-900 space-y-4">
            {MenuItems.items.map((item, index) => (
              <div key={index} className="flex">
                <Link
                  to={item.link}
                  className="mx-8 mt-2 mb-2 rounded text-white text-sm font-light hover:bg-white hover:text-black"
                >
                  <ion-icon name={item.icon} className="mr-2"></ion-icon>
                  <span className="ml-2">{item.title}</span>
                </Link>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default InstructorToggles;
