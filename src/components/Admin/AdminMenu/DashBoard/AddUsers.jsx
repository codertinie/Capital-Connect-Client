import React, { useState } from "react";

const AddUsers = () => {

const [formData, setFormData] = useState({
    username: "",
    email: "",
    password: "",
    password_confirmation:"",
    type: [],
  });



// const handleChange=(e)=>setFormData({...formData,[e.target.id]:e.target.value});
const handleChange = (e) => {
    const { id, value, type, checked } = e.target;
    if (type === "radio") {
      if (checked) {
        setFormData((prevState) => ({
          ...prevState,
          type: value,
        }));
      }
    } else {
      setFormData((prevState) => ({
        ...prevState,
        [id]: value,
      }));
    }
  };


const handleSubmit=(e)=>{
    e.preventDefault();
    // if (formData.userType !== "student" && formData.userType !== "instructor") {
    //   alert("Please select a user type");
    //   return;
    // }
    console.log(formData)
    createAccount()
  }



const createAccount = () => {
  const userData = {
    ...formData,
    password: formData['password'],
    password_confirmation: formData['password_confirmation']
  };
  fetch('https://cc-api-ku90.onrender.com/users', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Accept: "application/json",
    },
    body: JSON.stringify({ user: userData })
  })
    .then(response => response.json())
    .then((data) => {
      console.log(data)
      window.location.reload();
    })

    .catch(error => console.error(error));


};

  return (
    <div className="bg-gray-300 rounded-md  px-4 pt-6 pb-8 mb-4 flex flex-col">
      <h1 className="font-medium text-sm mb-6 text-center bg-blue-400 border-black text-white p-2 rounded-md shadow-lg">
        Add New User
      </h1>
      <form >
        <div className="-mx-3  mb-6">
          <div className="px-0 mb-6 md:mb-0">
            <input
              className="appearance-none block w-full  text-gray-700 border-b border-gray-400
            py-3 px-4 mb-3 leading-tight focus:outline-none focus:bg-white"
              id="username"
              type="text"
              placeholder="Username"
              value={formData.username}
              onChange={handleChange}
            />
          </div>
          <div className=" px-0">
            <input
              className="appearance-none block w-full  text-gray-700 border-b border-gray-400
            py-3 px-4 leading-tight focus:outline-none focus:bg-white focus:border-gray-500"
              id="email"
              type="email"
              placeholder="Email"
              value={formData.email}
              onChange={handleChange}
            />
          </div>
        </div>
        <div className="-mx-3  mb-6">
          <div className=" px-0 mb-6 md:mb-0">
            <input
              className="appearance-none block w-full  text-gray-700 border-b border-gray-400  py-3
            mb-3 px-4 backdrop:leading-tight focus:outline-none focus:bg-white focus:border-gray-500"
              id="password"
              type="password"
              placeholder="Password"
              value={formData.password}
              onChange={handleChange}
            />
          </div>
          <div className=" px-0 ">
            <input
              className="appearance-none block w-full  text-gray-700 border-b border-gray-400  py-3
            leading-tight px-4 focus:outline-none focus:bg-white focus:border-gray-500"
              id="password_confirmation"
              type="password"
              placeholder="Confirm Password"
              value={formData.password_confirmation}
              onChange={handleChange}            />
          </div>
        </div>
        <div className="mb-6 flex border-b border-gray-400 justify-between">
          <div className="">
            <label className="inline-flex items-center mr-6">
              <input
                type="radio"
                className="form-radio"
                name="type"
                value="Student"
                onChange={handleChange}
              />
              <span className="ml-2 text-gray-700">Student</span>
            </label>
            <label className="inline-flex items-center">
              <input
                type="radio"
                className="form-radio"
                name="type"
                value="Instructor"
                onChange={handleChange}
              />
              <span className="ml-2 text-gray-700">Instructor</span>
            </label>
          </div>
        </div>
        <div className="flex items-center justify-between">
          <button
            className="border-blue-500 border hover:border-blue-700 w-full text-blue-500 font-bold p-4 hover:text-xs focus:outline-none focus:shadow-outline"
            type="button"
            onClick={handleSubmit}
          >
            Register User
          </button>
        </div>
      </form>
    </div>
  );
};

export default AddUsers;
