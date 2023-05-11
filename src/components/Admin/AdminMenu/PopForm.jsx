import React, { useState,useEffect } from "react";

const PopupForm = ({ handleClose, handleSubmit }) => {
  const [formData, setFormData] = useState({

  });

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData({ ...formData, [name]: value });
  };





  const handleFormSubmit = (event) => {
    event.preventDefault();
    handleSubmit(formData);
    handleClose();
  };
  useEffect(()=>{
    console.log(formData);
  },[formData])


  return (
    <div className="fixed inset-0 bg-gray-700 bg-opacity-50 flex justify-center mt-16 mb-8 items-center p-0 md:pl-32">
      <div className="bg-white rounded-md shadow-md p-4">
        <h2 className="text-lg font-medium mb-2">Add Schedule</h2>
        <form onSubmit={handleFormSubmit}>
          <div className="mb-4">
            <label
              className="block text-gray-700 font-medium mb-2"
              htmlFor="student"
            >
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
          {/* <div className="mb-4">
            <label
              className="block text-gray-700 font-medium mb-2"
              htmlFor="code"
            >
              Booking Code
            </label>
            <input
              className="border-gray-400 border-2 p-2 w-full"
              type="code"
              name="code"
              id="code"
              onChange={handleChange}
            />
          </div> */}
          <div className="mb-4">
            <label
              className="block text-gray-700 font-medium mb-2"
              htmlFor="date"
            >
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

          <div className="mb-4">
            <label
              className="block text-gray-700 font-medium mb-2"
              htmlFor="instructor"
            >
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
          {/* # Destination */}
          <div className="mb-4">
            <label htmlFor="detination" className="block font-medium mb-2">
              Destination
            </label>
            <div className="flex flex-col md:flex-row space-y-4 md:space-y-0   space-x-0 md:space-x-4">
              <select

                id="destination"
                name="destinationType"
                type="text"

                className="w-full border-gray-300 rounded-md mb-2 py-2 px-3"
                // value={destination}
                onChange={handleChange}
              >
                <option value="">Destination Type</option>
                <option value="X-Country">X-Country</option>
                <option value="Circuit">Circuit</option>
                <option value="Local">Local</option>
              </select>
              <select
                id="duration"
                type="text"
                name="duration"
                className="w-full border-gray-300 rounded-md py-2 px-3"
                // value={duration}
                onChange={handleChange}
              >
                <option value="">Select Duration</option>
                <option value="1 Hr">1 Hr</option>
                <option value="3 Hrs">3 Hrs</option>
                <option value="5 Hrs">5 Hrs</option>
              </select>
            </div>
          </div>

          {/* Flying time */}
          <div className="mb-8">
            <label
              className="block text-gray-700 font-medium mb-2"
              htmlFor="flying_time"
            >
              From/To
            </label>
            <div className="flex flex-col md:flex-row space-y-4 md:space-y-0   space-x-0 md:space-x-4">
              <input
                type="time"
                id="startTime"
                name="startTime"
                className="w-full border-2 border-gray-300 text-gray-400 rounded-md py-2 px-3"
                // value={startTime}
                onChange={handleChange}
              />
              {/* <div className="mt-4 flex-col">
            <ion-icon name="arrow-forward-sharp"></ion-icon>
            <ion-icon name="arrow-back-sharp"></ion-icon>
            </div> */}
              <input
                type="time"
                id="stopTime"
                name="stopTime"
                className="w-full border-2 border-gray-300 text-gray-400 rounded-md py-2 px-3"
                // value={stopTime}
                onChange={handleChange}
              />
            </div>
          </div>
          <div className="flex justify-end">
            <button
              className="bg-blue-500 hover:bg-blue-700 text-white font-medium py-2 px-4 rounded-md mr-2"
              type="submit"
            >
              Submit
            </button>
            <button
              className="bg-gray-400 hover:bg-gray-600 text-white font-medium py-2 px-4 rounded-md"
              type="button"
              onClick={handleClose}
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default PopupForm;
