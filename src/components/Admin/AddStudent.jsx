import React, { useState } from "react";

const AddStudent = ({ handleClose, handleSubmit }) => {
  const [formData, setFormData] = useState({});

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleFormSubmit = (event) => {
    event.preventDefault();
    handleSubmit(formData);
    handleClose();
  };

  return (
    <div className="fixed inset-0 bg-gray-700 bg-opacity-50 flex justify-center items-center">
    <div className="bg-white rounded-md shadow-md p-4">
      <h2 className="text-lg font-medium mb-2">Add Student</h2>
      <form onSubmit={handleFormSubmit}>
        <div className="mb-4">
          <label className="block text-gray-700 font-medium mb-2" htmlFor="username">
            Username
          </label>
          <input
            className="border-gray-400 border-2 p-2 w-full"
            type="text"
            name="username"
            id="username"
            onChange={handleChange}
          />
        </div>
        <div className="mb-4">
          <label className="block text-gray-700 font-medium mb-2" htmlFor="email">
            Email
          </label>
          <input
            className="border-gray-400 border-2 p-2 w-full"
            type="email"
            name="email"
            id="email"
            onChange={handleChange}
          />
        </div>
        <div className="mb-4">
          <label className="block text-gray-700 font-medium mb-2" htmlFor="password">
            Password
          </label>
          <input
            className="border-gray-400 border-2 p-2 w-full"
            type="password"
            name="password"
            id="password"
            onChange={handleChange}
          />
        </div>
        <div className="mb-4">
          <label className="block text-gray-700 font-medium mb-2" htmlFor="passwordConfirm">
            Confirm Password
          </label>
          <input
            className="border-gray-400 border-2 p-2 w-full"
            type="password"
            name="passwordConfirm"
            id="passwordConfirm"
            onChange={handleChange}
          />
        </div>
        <div className="flex justify-end">
          <button className="bg-blue-500 hover:bg-blue-700 text-white font-medium py-2 px-4 rounded-md mr-2" type="submit">
            Submit
          </button>
          <button className="bg-gray-400 hover:bg-gray-600 text-white font-medium py-2 px-4 rounded-md" type="button" onClick={handleClose}>
            Cancel
          </button>
        </div>
      </form>
    </div>
  </div>

  );
};

export default AddStudent;
