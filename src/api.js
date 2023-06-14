// api.js

export const authenticatedFetch = (url, options = {}) => {
  const token = localStorage.getItem("jwt"); // Retrieve the token from local storage
  const headers = {
    ...options.headers,
    // Include the token in the Authorization header
    Authorization: `Bearer ${token}` 
  };

  return fetch(url, { ...options, headers });
};
