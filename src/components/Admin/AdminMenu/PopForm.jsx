import React, { useState } from "react";

const PopupForm = ({ handleClose, handleSubmit }) => {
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
        <h2 className="text-lg font-medium mb-2">Add Schedule</h2>
        <form onSubmit={handleFormSubmit}>
          <div className="mb-4">
            <label className="block text-gray-700 font-medium mb-2" htmlFor="student">
              Student
            </label>
            <input
              className="border-gray-400 border-2 p-2 w-full"
              type="text"
              name="student"
              id="student"
              onChange={handleChange}
            />
          </div>
          <div className="mb-4">
            <label className="block text-gray-700 font-medium mb-2" htmlFor="flying_time">
              Flying Time
            </label>
            <input
              className="border-gray-400 border-2 p-2 w-full"
              type="time"
              name="flying_time"
              valu
              id="flying_time"
              onChange={handleChange}
            />
          </div>
          <div className="mb-4">
            <label className="block text-gray-700 font-medium mb-2" htmlFor="instructor">
              Instructor
            </label>
            <select
           className="border-gray-400 border-2 p-2 w-full"
           type="text"
           name="instructor"
           id="instructor"
           onChange={handleChange}
          >
            <option value="">Select an Instructor</option>
            <option value="Polly Inde">Polly Inde</option>
            <option value="Joan Ndunge">Joan Ndunge</option>
            <option value="Bit Man">Bit Man</option>
          </select>
          </div>
          <div className="mb-4">
            <label className="block text-gray-700 font-medium mb-2" htmlFor="date">
              Date
            </label>
            <input
              type="date"
              id="date"
              name="date"
              className="w-full border-2 border-gray-300 text-gray-400 rounded-md py-2 px-3"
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

export default PopupForm;
