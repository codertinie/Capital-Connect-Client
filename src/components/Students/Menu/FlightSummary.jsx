import React from 'react'

const FlightSummary = () => {
  return (
    <div>
      <p>Here's the flight summary:</p>
      <div className="bg-white shadow overflow-hidden sm:rounded-lg">
        <div className="px-4 py-5 sm:px-6">
          <h3 className="text-lg leading-6 font-medium text-gray-900">Flight Information</h3>
          <p className="mt-1 max-w-2xl text-sm text-gray-500">Details of your booked flight</p>
        </div>
        <div className="border-t border-gray-200 px-4 py-5 sm:p-0">
          <dl className="sm:divide-y sm:divide-gray-200">
            <div className="sm:flex sm:px-6 sm:py-5">
              <dt className="text-sm font-medium text-gray-500 sm:w-40 sm:flex-shrink-0">Flight Number</dt>
              <dd className="mt-1 text-sm text-gray-900 sm:mt-0 sm:ml-6">AC175</dd>
            </div>
            <div className="sm:flex sm:px-6 sm:py-5">
              <dt className="text-sm font-medium text-gray-500 sm:w-40 sm:flex-shrink-0">Departure Time</dt>
              <dd className="mt-1 text-sm text-gray-900 sm:mt-0 sm:ml-6">2023-04-10 08:00</dd>
            </div>
            <div className="sm:flex sm:px-6 sm:py-5">
              <dt className="text-sm font-medium text-gray-500 sm:w-40 sm:flex-shrink-0">Arrival Time</dt>
              <dd className="mt-1 text-sm text-gray-900 sm:mt-0 sm:ml-6">2023-04-10 10:30</dd>
            </div>
            <div className="sm:flex sm:px-6 sm:py-5">
              <dt className="text-sm font-medium text-gray-500 sm:w-40 sm:flex-shrink-0">Departure Airport</dt>
              <dd className="mt-1 text-sm text-gray-900 sm:mt-0 sm:ml-6">YYZ</dd>
            </div>
            <div className="sm:flex sm:px-6 sm:py-5">
              <dt className="text-sm font-medium text-gray-500 sm:w-40 sm:flex-shrink-0">Arrival Airport</dt>
              <dd className="mt-1 text-sm text-gray-900 sm:mt-0 sm:ml-6">LHR</dd>
            </div>
          </dl>
        </div>
      </div>
    </div>
  )
}

export default FlightSummary
