import React, { useState } from 'react'


const FlightSchedule = () => {
  // example flight schedule data
  const [flights, setFlights] = useState([
    { id: 1, date: '2023-04-02', time: '10:00', from: 'Nairobi', to: 'Mombasa' },
    { id: 2, date: '2023-04-03', time: '14:00', from: 'Mombasa', to: 'Nairobi' },
    { id: 3, date: '2023-04-04', time: '12:00', from: 'Nairobi', to: 'Kisumu' },
  ])

  const handleAddFlight = () => {
    // code to add a new flight to the flights array
    const newFlight = {
      id: flights.length + 1,
      date: '2023-04-05',
      time: '9:00',
      from: 'Kisumu',
      to: 'Nairobi',
    }
    setFlights([...flights, newFlight])
  }

  return (
    <div>

      <div className='w-full h-full'>
      <p>Here's the flight schedule:</p>
      <table className="table-auto h-48 w-full ">
        <thead>
          <tr>
            <th className="px-4 py-2">ID</th>
            <th className="px-4 py-2">Date</th>
            <th className="px-4 py-2">Time</th>
            <th className="px-4 py-2">From</th>
            <th className="px-4 py-2">To</th>
          </tr>
        </thead>
        <tbody>
          {flights.map(flight => (
            <tr key={flight.id}>
              <td className="border px-4 py-2">{flight.id}</td>
              <td className="border px-4 py-2">{flight.date}</td>
              <td className="border px-4 py-2">{flight.time}</td>
              <td className="border px-4 py-2">{flight.from}</td>
              <td className="border px-4 py-2">{flight.to}</td>
            </tr>
          ))}
        </tbody>
      </table>
      {/* <button className="mt-4 py-2 px-4 bg-blue-500 text-white rounded" onClick={handleAddFlight}>
        Book a Flight
      </button> */}
    </div>
    </div>
  )
}

export default FlightSchedule
