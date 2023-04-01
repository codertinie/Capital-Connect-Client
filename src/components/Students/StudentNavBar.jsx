import React from "react";
import ToggleButtons from "./ToggleButtons";

const StudentNavBar = () => {
  return (
    <div>
      <nav class="h-16 py-1 px-4 bg-white shadow-md sticky top-0 left-0 z-50">
        <div class="flex items-center h-full gap-12">
            <ToggleButtons />
          <i class="bx bx-menu text-2xl cursor-pointer toggle-sidebar"></i>
          <a href="a" class="flex items-center gap-4">
            <span class="w-12 aspect-square flex items-center justify-center text-white text-2xl bg-indigo-600">
              <i class="bx bx-shopping-bag"></i>
            </span>
            <span class="text-2xl font-semibold">CAPITALCONNECT</span>
          </a>
          <form action="" class="flex-1 max-w-lg hidden md:block">
            <input
              type="search"
              placeholder="Search..."
              class="w-full py-2 px-4 rounded bg-gray-100 border border-gray-200 outline-none
                focus:ring-4 focus:ring-blue-100 focus:border-blue-600"
            />
          </form>
          <a
            href="a"
            class="ml-auto relative text-gray-500 hover:text-gray-800 hidden md:block"
          >
            <span
              class="absolute -top-1 w-2 h-2 rounded-full bg-red-600 left-1/2
                 -translate-x-1/2"
            >
              <ion-icon name="mail-outline"></ion-icon>
            </span>
          </a>
          <a
            href="a"
            class="relative text-gray-500 hover:text-gray-800 ml-auto md:ml-0"
          >
            <span class="absolute -top-1 w-2 h-2 rounded-full bg-red-600 left-1/2 -translate-x-1/2">
              <ion-icon name="notifications-outline"></ion-icon>
            </span>
          </a>
        </div>
      </nav>
    </div>
  );
};

export default StudentNavBar;
