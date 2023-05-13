import React, { useState } from 'react'

const StudentSecurity = () => {
  const [formValues, setFormValues] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: ''
  })

  const handleChange = e => {
    const { name, value } = e.target
    setFormValues(prevState => ({ ...prevState, [name]: value }))
  }

  const handleSubmit = e => {
    e.preventDefault()
    console.log(formValues)
  }

  return (
    <div className="w-full mx-auto my-8">
        <h1 className="text-start mb-8 font-bold border-b ">Change Password</h1>
      <form onSubmit={handleSubmit} className=" mb-4 ">

        <div className='grid grid-cols-1 md:grid-cols-2 space-x-0 md:space-x-8'>
        <div className="mb-4 ">
          <label className="block mb-2" htmlFor="currentPassword">
            Current Password
          </label>
          <input
            className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
            id="currentPassword"
            type="password"
            name="currentPassword"
            placeholder="********"
            value={formValues.currentPassword}
            onChange={handleChange}
          />
        </div>
        <div className="mb-4">
          <label className="block mb-2" htmlFor="newPassword">
            New Password
          </label>
          <input
            className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
            id="newPassword"
            type="password"
            name="newPassword"
            placeholder="********"
            value={formValues.newPassword}
            onChange={handleChange}
          />
        </div>
        </div>

        <div className="mb-6">
          <label className="block mb-2" htmlFor="confirmPassword">
            Confirm Password
          </label>
          <input
            className="shadow appearance-none border rounded w-full md:w-1/2 py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
            id="confirmPassword"
            type="password"
            name="confirmPassword"
            placeholder="********"
            value={formValues.confirmPassword}
            onChange={handleChange}
          />
        </div>

      </form>
      <div className="flex items-center mt-32 justify-between">
          <button
            className="bg-blue-900 hover:bg-blue-500 hover:text-lg text-white font-bold py-2 px-4  w-full focus:outline-none focus:shadow-outline"
            type="submit"
          >
            Save
          </button>
        </div>
    </div>
  )
}

export default StudentSecurity
