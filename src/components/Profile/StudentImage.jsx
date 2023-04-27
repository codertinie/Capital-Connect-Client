import { useState } from "react";

const StudentImage = () => {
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
    <div>
        <h1 className="text-start mb-8 font-bold underline">Profile Picture For {user.username} </h1>
        {successMessage && (
          <div className="text-green-500">{successMessage}</div>
        )}
         <div className="grid grid-cols-1 md:grid-cols-2 ">
         <div className="change p-5">


         <img
            className="card-image "
            src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT1n-NbIQ4c21T-zArgyHZR04jQSSInAtT1Og&usqp=CAU"
            alt="profile"
          />




          </div>

          <div className="flex flex-col p-5">
          <h1 className=" text-start text-2xl mb-0 ">Edit Profile Picture</h1>
          <div className="mb-8">
          <label className="bg-gray-500 border-b py-1 px-2 text-white" htmlFor="text">
            Choose image
          </label>
          <input
           className="bg-black text-white" type="file"
          />
          </div>
          <label className="text-2xl">Edit Description</label>
          <p
            className=" max-w-md border-4 rounded-lg p-4 bg-transparent border-blue-900"
            contentEditable={true}
          >
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Neque
            tempore reiciendis quae. Impedit veritatis aliquam vitae vel rerum
            praesentium earum amet provident, saepe voluptas explicabo, itaque
            consequatur quam voluptate reiciendis.
          </p>

          </div>

        </div>
        <div className="group relative w-full flex justify-center py-2 px-4 border border-transparent text-sm font-medium rounded-md text-white bg-blue-900 hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-purple-500 mt-10">
            <button>UPDATE</button>
          </div>
    </div>
  )
}

export default StudentImage