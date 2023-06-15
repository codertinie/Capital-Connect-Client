// holds the template and styles for a simple "Remember me" functionality.

import { useState, useEffect } from "react";

export default function FormExtra({ setToken, setUser }) {
  const [rememberMe, setRememberMe] = useState(false);
  
  const handleRememberMeChange = (e) => {
    setRememberMe(e.target.checked);
  };

  // useEffect(() => {
  //   console.log("useEffect called");
  //   if (!rememberMe) {
  //     const timeoutId = setTimeout(() => {
  //       console.log("Clearing local storage");
  //       localStorage.clear();
  //       console.log("Local storage cleared");
  //     }, 8000);
  //     return () => clearTimeout(timeoutId);
  //   }
  // }, [rememberMe]);

  


  return (
    <div className="flex items-center justify-between ">
      <div className="flex items-center">
        <input
          id="remember-me"
          name="remember-me"
          type="checkbox"
          className="h-4 w-4 text-purple-600 focus:ring-purple-500 border-gray-300 rounded"
          checked={rememberMe}
          onChange={handleRememberMeChange}
        />
        <label htmlFor="remember-me" className="ml-2 block text-sm text-gray-900">
          Remember me
        </label>
      </div>

      <div className="text-sm">
        <a href="#" className="font-medium text-blue-900 hover:text-blue-500">
          Forgot your password?
        </a>
      </div>
    </div>
  );
}
