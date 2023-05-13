import { useState } from "react";
import UserDescription from "./UserDescription";

const UserImage = () => {
  const user = JSON.parse(localStorage.getItem("user"));

  return (
    <div>
      <h1 className="text-start mb-8 font-bold border-b ">
        Profile Picture For {user.username.toUpperCase()}{" "}
      </h1>
      {/* {successMessage && <div className="text-green-500">{successMessage}</div>} */}
      <div className="grid grid-cols-1 md:grid-cols-2 ">
        <div className="change p-5 pt-16 md:border-r-4">
          <img
            className="card-image "
            src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT1n-NbIQ4c21T-zArgyHZR04jQSSInAtT1Og&usqp=CAU"
            alt="profile"
          />
        </div>

        <div className="flex flex-col  p-5">
          <h1 className=" text-start text-2xl mb-0 ">Edit Profile Picture</h1>
          <div className="mb-8">
            <label
              className="bg-gray-500 border-b py-1 px-2 text-white"
              htmlFor="text"
            >
              Choose image
            </label>
            <input className="bg-black text-white" type="file" />
          </div>
          <div>
            <label className="text-2xl">Edit Description</label>
            <UserDescription />
          </div>
        </div>
      </div>

        <button className=" text-center w-full flex justify-center py-2 px-4 border border-transparent text-sm font-medium hover:text-lg text-white bg-blue-900 hover:bg-blue-600
           focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-purple-500 mt-0">UPDATE</button>


    </div>
  );
};

export default UserImage;
