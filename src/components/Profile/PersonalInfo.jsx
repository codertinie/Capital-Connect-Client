import { useState } from "react";
import "./EditProfile.css";
// import { Token } from "@mui/icons-material";

const PersonalInfo = () => {
  // to access the user object in a different component
  const user = JSON.parse(localStorage.getItem("user"));
  //authorization token
  const token = localStorage.getItem("jwt");
  const [updateState, setUpdateState] = useState(user);
  const [successMessage, setSuccessMessage] = useState("");

  const handleChange = (e) =>
    setUpdateState({ ...updateState, [e.target.id]: e.target.value });

  console.log(token);
  function handleUpdate(e) {
    e.preventDefault();
    console.log(updateState);
    updateGeneralInformation();
  }

  const updateGeneralInformation = () => {
    // API endpoint URL
    const url = `https://cc-api-ku90.onrender.com/users/${user.id}`;

    // prepare request body
    const requestBody = {
      first_name: updateState.first_name,
      last_name: updateState.last_name,
      birthday: updateState.birthday,
      gender: updateState.gender,
      email: updateState.email,
      phone_number: updateState.phone_number,
      id_number: updateState.idNumber,
      license: updateState.licenseNumber,
    };

    // prepare request options
    const options = {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(requestBody),
    };

    // send request to API endpoint
    fetch(url, options)
      .then((response) => {
        if (response.ok) {
          // update user object in local storage
          localStorage.setItem("user", JSON.stringify(updateState));
          console.log("User data updated successfully!");
          setSuccessMessage("Profile updated successfully!");
          window.location.reload(); // reload the page
        } else {
          console.log("Failed to update user data.");
          alert("Session expired Please login");
          window.location.href = "/";
        }
      })
      .catch((error) => console.error(error));
  };

  return (
    <>
      <div className=" ">
        <h1 className="text-start mb-8 font-bold border-b ">
          Personal information
        </h1>
        {successMessage && (
          <div className="text-green-500">{successMessage}</div>
        )}
        <form className="w-full" action="" onSubmit={handleUpdate}>
          <div className="w-full grid grid-cols-1 md:grid-cols-2 space-x-0 md:space-x-8 mx ">
            <div className="mb-4">
              <label htmlFor="first_name">First Name</label>
              <input
                type="text"
                name="first name"
                id="first_name"
                placeholder="Enter your first name"
                onChange={handleChange}
                value={updateState.first_name}
                className="w-full border-gray-300 border-2 rounded-md py-2 px-3 "
              />
            </div>

            <div className="mb-4">
              <label htmlFor="last-name ">Last Name</label>
              <input
                type="text"
                name="last name"
                id="last_name"
                placeholder="Also your last name"
                onChange={handleChange}
                value={updateState.last_name}
                className="w-full border-gray-300 border-2 rounded-md py-2 px-3 "
              />
            </div>
          </div>

          <div className="w-full grid grid-cols-1 md:grid-cols-2 space-x-0 md:space-x-8 ">
            <div className="mb-4">
              <label htmlFor="birthday">Birthday</label>
              <input
                type="date"
                name="birthday"
                id="birthday"
                onChange={handleChange}
                value={updateState.birthday}
                className="w-full border-gray-300 border-2 rounded-md py-2 px-3 "
              />
            </div>

            <div className="mb-4">
              <label htmlFor="gender">Gender</label>
              <select
                name="gender"
                id="gender"
                placeholder="Gender"
                onChange={handleChange}
                value={updateState.gender}
                className="w-full border-gray-300 border-2 rounded-md py-2 px-3 "
              >
                <option value="">choose one</option>
                <option value="male">Male</option>
                <option value="female">Female</option>
              </select>
            </div>
          </div>

          <div className="w-full grid grid-cols-1 md:grid-cols-2 space-x-0 md:space-x-8 ">
            <div className="">
              <label htmlFor="email">Email</label>
              <input
                type="email"
                name="email"
                id="email"
                placeholder="name@email.com"
                onChange={handleChange}
                value={updateState.email}
                className="w-full border-gray-300 border-2 rounded-md py-2 px-3 "
              />
            </div>
            <div className="">
              <label htmlFor="phone">Phone Number</label>
              <input
                type="phone"
                name="phone"
                id="phone_number"
                placeholder="07XX XXX XXX"
                onChange={handleChange}
                value={updateState.phone_number}
                className="w-full border-gray-300 border-2 rounded-md py-2 px-3 "
              />
            </div>
          </div>
          <div className="w-full grid grid-cols-1 md:grid-cols-2 space-x-0 md:space-x-8 ">
            <div className="mt-4">
              <label htmlFor="idNumber">ID/Passport </label>
              <input
                type="text"
                name="idNumber"
                id="idNumber"
                placeholder="1234567890"
                onChange={handleChange}
                value={updateState.id_number}
                className="w-full border-gray-300 border-2 rounded-md py-2 px-3"
              />
            </div>

            <div className="mt-4">
              <label htmlFor="licenseNumber">License </label>
              <input
                type="text"
                name="licenseNumber"
                id="licenseNumber"
                placeholder="1234567890"
                onChange={handleChange}
                value={updateState.license}
                className="w-full border-gray-300 border-2 rounded-md py-2 px-3"
              />
            </div>
          </div>
          <div className="">
            <button
              className=" w-full flex justify-center py-2 mt-24 hover:text-lg  px-0 rounded-sm border border-transparent text-sm font-medium  text-white
           bg-blue-900 hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-purple-500"
              type="submit"
            >
                UPDATE
            </button>
          </div>
        </form>
      </div>
    </>
  );
};

export default PersonalInfo;
