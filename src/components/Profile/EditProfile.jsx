import { useState } from "react";
import "./EditProfile.css";
// import { Token } from "@mui/icons-material";

const EditProfile = () => {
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
      <div className="grid grid-cols-1 md:grid-cols-2 pl-0 md:pl-72 gap-4 md:gap-32 mt-6 mx-8 md:mx-0  ">
        <div className="general_info xl:w-2/3 w-full ">
          <div className="bg-white shadow-sm mb-0 border border-gray-200 rounded-lg">
            <h1>General information</h1>
            {successMessage && (
              <div className="text-green-500">{successMessage}</div>
            )}
            <form action="" onSubmit={handleUpdate}>
              <div className="centre">
                <div className="mb-3 mx-auto md:w-1/2">
                  <label htmlFor="first_name">First Name</label>
                  <input
                    type="text"
                    name="first name"
                    id="first_name"
                    placeholder="Enter your first name"
                    onChange={handleChange}
                    value={updateState.first_name}
                  />
                </div>

                <div className="last-name mb-3 mx-auto md:w-1/2">
                  <label htmlFor="last-name mb-3 mx-auto md:w-1/2">
                    Last Name
                  </label>
                  <input
                    type="text"
                    name="last name"
                    id="last_name"
                    placeholder="Also your last name"
                    onChange={handleChange}
                    value={updateState.last_name}
                  />
                </div>
              </div>

              <div className="centre">
                <div className="birthday mb-3 mx-auto md:w-1/2">
                  <label htmlFor="birthday">Birthday</label>
                  <input
                    type="date"
                    name="birthday"
                    id="birthday"
                    onChange={handleChange}
                    value={updateState.birthday}
                  />
                </div>

                <div className="gender mb-3 mx-auto md:w-1/2">
                  <label htmlFor="gender">Gender</label>
                  <select
                    name="gender"
                    id="gender"
                    placeholder="Gender"
                    onChange={handleChange}
                    value={updateState.gender}
                  >
                    <option value="" disabled hidden>
                      choose one
                    </option>
                    <option value="male">Male</option>
                    <option value="female">Female</option>
                  </select>
                </div>
              </div>

              <div className="centre">
                <div className="email mb-3 mx-auto md:w-1/2">
                  <label htmlFor="email">Email</label>
                  <input
                    type="email"
                    name="email"
                    id="email"
                    placeholder="name@email.com"
                    onChange={handleChange}
                    value={updateState.email}
                  />
                </div>

                <div className="phone mb-3 mx-auto md:w-1/2">
                  <label htmlFor="phone">Phone Number</label>
                  <input
                    type="phone"
                    name="phone"
                    id="phone_number"
                    placeholder="07XX XXX XXX"
                    onChange={handleChange}
                    value={updateState.phone_number}
                  />
                </div>
              </div>
              <div className="group relative w-full flex justify-center py-2 mt-48  px-4 border border-transparent text-sm font-medium rounded-md text-white bg-blue-900 hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-purple-500">
                <button type="submit">Save all</button>
              </div>
            </form>
          </div>
        </div>

        <div className="profile-section">
          <img
            className="card-image mt-4"
            src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT1n-NbIQ4c21T-zArgyHZR04jQSSInAtT1Og&usqp=CAU"
            alt="profile"
          />

          <h1 className=" text-center text-2xl mb-3">{user.username}</h1>
          <p
            className=" max-w-md border-4 rounded-lg p-4 bg-transparent border-blue-900"
            contentEditable={true}
          >
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Neque
            tempore reiciendis quae. Impedit veritatis aliquam vitae vel rerum
            praesentium earum amet provident, saepe voluptas explicabo, itaque
            consequatur quam voluptate reiciendis.
          </p>
          <div className="change p-5">
            <label htmlFor="text">Choose image</label>
            <input type="file" />
          </div>
          <div className="group relative w-full flex justify-center py-2 px-4 border border-transparent text-sm font-medium rounded-md text-white bg-blue-900 hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-purple-500 mt-10">
            <button>UPDATE</button>
          </div>
        </div>
      </div>
    </>
  );
};

export default EditProfile;
