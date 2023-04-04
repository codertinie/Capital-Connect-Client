import React from "react";

const InstructorAssessment = () => {
  return (
    <div className="gap-0 bg-white p-4  mt-4 shadow-lg">
      <div className="py-4">
        <h1 className=" text-blue-500 text-center text-2xl font-medium">
          Instructor Assessment
        </h1>
        <p className="text-gray-600 mb-4 py-4">
          Assessing practice flight performance of:{" "}
          <span className="block font-bold">Student Name</span>{" "}
        </p>
        <div className="mb-4">
          <label
            className="block font-medium text-gray-700 mb-2"
            htmlFor="flight-booking"
          >
            Flight Booking:
          </label>
          <select
            id="flight-booking"
            name="flight-booking"
            className="form-select w-full"
          >
            <option value="">Select a booking</option>
            <option value="booking-1">Booking 1</option>
            <option value="booking-2">Booking 2</option>
            <option value="booking-3">Booking 3</option>
          </select>
        </div>
        <div className="mb-4">
          <label
            className="block font-medium text-gray-700 mb-2"
            htmlFor="assessment-notes"
          >
            Assessment Notes:
          </label>
          <textarea
            id="assessment-notes"
            name="assessment-notes"
            className="form-textarea bg-slate-500 text-white w-full"
            rows="3"
          ></textarea>
        </div>
        <button className="bg-blue-500 hover:bg-blue-600 text-white font-bold py-2 px-4 rounded">
          Submit Assessment
        </button>
      </div>
    </div>
  );
};

export default InstructorAssessment;
