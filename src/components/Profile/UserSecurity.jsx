import React, { useState } from "react";
import { authenticatedFetch } from "../../api";
import { HiEye, HiEyeOff } from "react-icons/hi";

const UserSecurity = () => {
  // to access the user object in a different component
  const user = JSON.parse(localStorage.getItem("user"));

  const [formValues, setFormValues] = useState({
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
    email: user.email,
  });

  const [successMessage, setSuccessMessage] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showCurrentPassword, setShowCurrentPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormValues((prevState) => ({ ...prevState, [name]: value }));
  };

  const handleToggleNewPassword = () => {
    setShowNewPassword((prevState) => !prevState);
  };

  const handleToggleCurrentPassword = () => {
    setShowCurrentPassword((prevState) => !prevState);
  };

  const handleToggleConfirmPassword = () => {
    setShowConfirmPassword((prevState) => !prevState);
  };

  // console.log(user);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await authenticatedFetch("/update_password", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          currentPassword: formValues.currentPassword,
          newPassword: formValues.newPassword,
          confirmPassword: formValues.confirmPassword,
        }),
      });
      const data = await response.json().catch(() => ({}));
      if (!response.ok) {
        throw new Error(data.error || data.message || "Password update failed.");
      }
      setSuccessMessage("Password updated successfully");
      setErrorMessage("");
      setFormValues({
        currentPassword: "",
        newPassword: "",
        confirmPassword: "",
      });
    } catch (error) {
      setSuccessMessage("");
      setErrorMessage(error.message || "Password update failed.");
      setFormValues({
        currentPassword: "",
        newPassword: "",
        confirmPassword: "",
      });
    }
  };

  return (
    <div className="w-full mx-auto my-8">
      <h1 className="text-start mb-8 font-bold border-b ">Change Password</h1>
      <form onSubmit={handleSubmit} className=" mb-4 ">
        <div className="grid grid-cols-1 md:grid-cols-2 space-x-0 md:space-x-8">
          <div className="mb-4 relative">
            <label className="block mb-2" htmlFor="currentPassword">
              Current Password
            </label>
            <div className="flex items-center">
              <input
                className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                id="currentPassword"
                type={showCurrentPassword ? "text" : "password"}
                name="currentPassword"
                placeholder="********"
                value={formValues.currentPassword}
                onChange={handleChange}
              />
              <div className="ml-2">
                {/* Toggle visibility icon */}
                {showCurrentPassword ? (
                  <HiEye
                    className="text-gray-400 cursor-pointer"
                    onClick={handleToggleCurrentPassword}
                  />
                ) : (
                  <HiEyeOff
                    className="text-gray-400 cursor-pointer"
                    onClick={handleToggleCurrentPassword}
                  />
                )}
              </div>
            </div>
          </div>

          <div className="mb-4">
            <label className="block mb-2" htmlFor="newPassword">
              New Password
            </label>
            <div className="flex items-center">
              <input
                className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                id="newPassword"
                type={showNewPassword ? "text" : "password"}
                name="newPassword"
                placeholder="********"
                value={formValues.newPassword}
                onChange={handleChange}
              />
              <div className="ml-2">
                {/* Toggle visibility icon */}
                {showNewPassword ? (
                  <HiEye
                    className="text-gray-400 cursor-pointer"
                    onClick={handleToggleNewPassword}
                  />
                ) : (
                  <HiEyeOff
                    className="text-gray-400 cursor-pointer"
                    onClick={handleToggleNewPassword}
                  />
                )}
              </div>
            </div>
          </div>
        </div>

        <div className="mb-6">
          <label className="block mb-2" htmlFor="confirmPassword">
            Confirm Password
          </label>
          <div className="flex items-center">
            <input
              className="shadow appearance-none border rounded w-full md:w-1/2 py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
              id="confirmPassword"
              type={showConfirmPassword ? "text" : "password"}
              name="confirmPassword"
              placeholder="********"
              value={formValues.confirmPassword}
              onChange={handleChange}
            />
            <div className="ml-2">
              {/* Toggle visibility icon */}
              {showConfirmPassword ? (
                <HiEye
                  className="text-gray-400 cursor-pointer"
                  onClick={handleToggleConfirmPassword}
                />
              ) : (
                <HiEyeOff
                  className="text-gray-400 cursor-pointer"
                  onClick={handleToggleConfirmPassword}
                />
              )}
            </div>
          </div>
        </div>

        {successMessage && <p className="text-green-500">{successMessage}</p>}

        {errorMessage && <p className="text-red-500">{errorMessage}</p>}
        <div className="flex items-center mt-32 justify-between">
          <button
            className="bg-blue-900 hover:bg-blue-500 hover:text-lg text-white font-medium py-2 px-4  w-full focus:outline-none focus:shadow-outline"
            type="submit"
          >
            UPDATE
          </button>
        </div>
      </form>
    </div>
  );
};

export default UserSecurity;
