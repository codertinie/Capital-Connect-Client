import React from 'react';
import FlightSchedule from './FlightSchedule';
import FlightSummary from './FlightSummary';

const BookFlight = () => {
  const [showFlightSchedule, setShowFlightSchedule] = React.useState(true);

  const toggleView = () => {
    setShowFlightSchedule((prev) => !prev);
  };

  return (
    <div>
      <h2 className="text-3xl font-medium mb-4">Book a Practice Flight</h2>
      <div className="flex justify-between mb-4">
        <button
          className={`px-4 py-2 rounded-lg focus:outline-none ${
            showFlightSchedule ? 'bg-gray-900 text-white' : 'bg-gray-200'
          }`}
          onClick={() => toggleView()}
        >
          Flight Schedule
        </button>
        <button
          className={`px-4 py-2 rounded-lg focus:outline-none ${
            !showFlightSchedule ? 'bg-gray-900 text-white' : 'bg-gray-200'
          }`}
          onClick={() => toggleView()}
        >
          Flight Summary
        </button>
      </div>
      {showFlightSchedule ? (
        <div>

          <FlightSchedule />

        </div>
      ) : (
        <div>

          <FlightSummary />

        </div>
      )}
    </div>
  );
};

export default BookFlight;
