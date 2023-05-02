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
          <label className="block text-gray-700 font-medium mb-2" htmlFor="name">
            Name
          </label>
          <input
            className="border-gray-400 border-2 p-2 w-full"
            type="text"
            name="name"
            id="name"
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
          <label className="block text-gray-700 font-medium mb-2" htmlFor="gender">
            Gender
          </label>
          <select
            className="border-gray-400 border-2 p-2 w-full"
            name="gender"
            id="gender"
            onChange={handleChange}
          >
            <option value="">Select Gender</option>
            <option value="male">m</option>
            <option value="female">f</option>
            <option value="other">Other</option>
          </select>
        </div>
        <div className="mb-4">
          <label className="block text-gray-700 font-medium mb-2" htmlFor="year">
            Year
          </label>
          <select
            className="border-gray-400 border-2 p-2 w-full"
            name="year"
            id="year"
            onChange={handleChange}
          >
            <option value="">Select Year</option>
            <option value="1">1</option>
            <option value="2">2</option>
            <option value="3">3</option>
            <option value="4">4</option>
          </select>
        </div>
        <div className="mb-4">
          <label className="block text-gray-700 font-medium mb-2" htmlFor="gender">
            Blood Group
          </label>
          <select
            className="border-gray-400 border-2 p-2 w-full"
            name="bloodGroup"
            id="bloodGroup"
            onChange={handleChange}
          >
            <option value="">Select Gender</option>
            <option value="A">A</option>
            <option value="B">B</option>
            <option value="O">O</option>
            <option value="AB">AB</option>
          </select>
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
