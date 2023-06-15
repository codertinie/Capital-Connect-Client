import React, { useState } from "react";
import { ClipLoader } from "react-spinners";

const AddUsers = () => {
  const [formData, setFormData] = useState({
    username: "",
    email: "",
    password: "",
    password_confirmation: "",
    type: [],
  });

  const [errorMessage, setErrorMessage] = useState("");
  const [successMessage, setSuccessMessage] = useState("");
  const [loading, setLoading] = useState(false);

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

  const validateEmail = (email) => {
    // Email validation regex pattern
    const pattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return pattern.test(email);
  };

  const validatePassword = (password) => {
    // Password length validation
    return password.length >= 8;
  };

  const validatePasswordConfirmation = (password, passwordConfirmation) => {
    // Password confirmation validation
    return password === passwordConfirmation;
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const { email, password, password_confirmation, type } = formData;

    // Validate email and password
    if (!validateEmail(email)) {
      setErrorMessage("Please enter a valid email address!");
      return;
    }

    if (!validatePassword(password)) {
      setErrorMessage("Password must be at least 8 characters long!");
      return;
    }

    if (!validatePasswordConfirmation(password, password_confirmation)) {
      setErrorMessage("Password confirmation does not match!");
      return;
    }

    if (!type || type.length === 0) {
      setErrorMessage("Please select a user type!");
      return;
    }

    setErrorMessage("");
    createAccount();
  };

  const createAccount = () => {
    const userData = {
      ...formData,
      password: formData["password"],
      password_confirmation: formData["password_confirmation"],
    };

    setLoading(true); // Set loading state to true

    fetch("https://cc-api-ku90.onrender.com/users", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify({ user: userData }),
    })
      .then((response) => {
        if (response.ok) {
          return response.json();
        } else {
          throw new Error("Email is already taken");
        }
      })
      .then((data) => {
        if (data.success) {
          setSuccessMessage("User created successfully");
          setErrorMessage("");
          setFormData({
            username: "",
            email: "",
            password: "",
            password_confirmation: "",
            type: [],
          });
        } else {
          setErrorMessage(data.error || "Failed to create user");
          setSuccessMessage("");
        }
        
      })
      .catch((error) => {
        setErrorMessage(
          error.message || "An error occurred while creating user"
        );
        console.error(error);
        setLoading(false); // Set loading state to false
      });
      
  };
  return (
    <div className="bg-gray-300 rounded-md  px-4 pt-6 pb-8 mb-4 flex flex-col">
      <h1 className="font-medium text-sm mb-6 text-center bg-blue-400 border-black text-white p-2 rounded-md shadow-lg">
        Add New User
      </h1>
      {errorMessage && (
        <div className="text-red-500 text-center mb-4">{errorMessage}</div>
      )}
      {successMessage && (
        <div className="text-green-500 text-center mb-4">{successMessage}</div>
      )}
      <form>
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
              onChange={handleChange}
            />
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
        {loading ? (
          <div className="flex justify-center items-center">
            <ClipLoader color="#000" loading={true} size={35} />{" "}
            {/* Render the ClipLoader component */}
          </div>
        ) : (
          <div className="flex items-center justify-between">
            <button
              className="border-blue-500 border hover:border-blue-700 w-full text-blue-500 font-bold p-4 hover:text-xs focus:outline-none focus:shadow-outline"
              type="button"
              onClick={handleSubmit}
            >
              Register User
            </button>
          </div>
        )}
      </form>
    </div>
  );
};

export default AddUsers;
