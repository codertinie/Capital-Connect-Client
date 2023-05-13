import React, { useState } from "react";

const StudentForm = () => {
  const [description, setDescription] = useState("");

  const handleDescriptionChange = (event) => {
    setDescription(event.target.value);
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    console.log("Submitted form with description:", description);
    // You can replace the console.log statement with your desired form submission logic
  };

  return (
    <div className="w-full h-96">
      <div className="">
        {/* <label htmlFor="description">Description:</label> */}
        <form onSubmit={handleSubmit}>
          <textarea
            className="border-2 border-gray-700 w-full h-44 p-4 text-gray-400 font-thin   text-sm "
            id="description"
            // placeholder=' Welcome to Capital Connect...'
            placeholder="Welcome to your aviation student dashboard. Here you can view your progress, manage your bookings,
        and interact with your instructors to book practice
        flights. Please make sure your fees balance is up to date before booking any flights."
            name="description"
            value={description}
            onChange={handleDescriptionChange}
          />
          <button
            className="border-blue-900 border-b hover:border-blue-500 w-full p-2 text-black hover:text-blue-500 text-start font-medium hover:text-xs"
            type="submit"
          >
            Save Description
          </button>
        </form>
      </div>
    </div>
  );
};

export default StudentForm;
