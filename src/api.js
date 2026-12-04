export const API_BASE_URL =
  process.env.REACT_APP_API_BASE_URL || "https://capital-connect-api.onrender.com";

export const apiFetch = (path, options = {}) => {
  const url = path.startsWith("http") ? path : `${API_BASE_URL}${path}`;
  return fetch(url, options);
};

export const authenticatedFetch = (path, options = {}) => {
  const token = localStorage.getItem("jwt");
  const url = path.startsWith("http") ? path : `${API_BASE_URL}${path}`;
  const headers = {
    ...options.headers,
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
  };

  return fetch(url, { ...options, headers });
};
