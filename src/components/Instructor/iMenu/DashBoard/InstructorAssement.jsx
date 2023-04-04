import React from 'react'

const InstructorAssessment = () => {
  return (
    <div className="bg-gray-100 py-10">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white shadow-lg rounded-lg overflow-hidden">
          <div className="px-4 py-5 sm:p-6">
            <h2 className="text-2xl font-semibold text-gray-800 mb-2">Instructor Assessment</h2>
            <p className="text-gray-600 mb-4">Assessing practice flight performance of Student Name</p>
            <div className="mb-4">
              <label className="block font-medium text-gray-700 mb-2" htmlFor="flight-booking">Flight Booking:</label>
              <select id="flight-booking" name="flight-booking" className="form-select w-full">
                <option value="">Select a booking</option>
                <option value="booking-1">Booking 1</option>
                <option value="booking-2">Booking 2</option>
                <option value="booking-3">Booking 3</option>
              </select>
            </div>
            <div className="mb-4">
              <label className="block font-medium text-gray-700 mb-2" htmlFor="assessment-notes">Assessment Notes:</label>
              <textarea id="assessment-notes" name="assessment-notes" className="form-textarea w-full" rows="3"></textarea>
            </div>
            <button className="bg-blue-500 hover:bg-blue-600 text-white font-bold py-2 px-4 rounded">
              Submit Assessment
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default InstructorAssessment