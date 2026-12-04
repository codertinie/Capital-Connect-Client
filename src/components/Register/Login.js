import { useState } from "react";
import { loginFields } from "./constants/formFields";
import FormAction from "./FormAction";
import FormExtra from "./FormExtra";
import Input from "./Input";
import { ClipLoader } from "react-spinners";

const fields = loginFields;
let fieldsState = {};
fields.forEach((field) => (fieldsState[field.id] = ""));

export default function Login() {
  const [loginState, setLoginState] = useState(fieldsState);
  const [error, setError] = useState(null);
  const [successMessage, setSuccessMessage] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setLoginState({ ...loginState, [e.target.id]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    authenticateUser();
  };

  const handleLoginSuccess = (data) => {
    // Handle successful login
    localStorage.setItem("jwt", data.jwt);
    // after successful login, store user object in local storage
    localStorage.setItem("user", JSON.stringify(data.user));
    console.log(data);
    // setUser(data.user)
    setSuccessMessage(`Welcome back ${data.user.username}!`);
    switch (data.user.type) {
      case "Admin":
        window.location.href = "/admin";
        break;
      case "Instructor":
        window.location.href = "/instructordashboard";
        break;
      case "Student":
        window.location.href = "/studentdashboard";
        break;
      default:
        // Handle unknown user type
        break;
    }
  };

  const handleLoginError = (error) => {
    // Handle login error
    console.error(error);
    setError("Invalid email or password. Please try again.");
  };

  // handle Login API Integration
  const authenticateUser = () => {
    const { email, password } = loginState;
    const body = JSON.stringify({ user: { email, password } });

    setLoading(true); // Set loading state to true

    fetch("https://capital-connect-api.onrender.com/login", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body,
    })
      .then((response) => {
        if (response.ok) {
          return response.json();
        } else {
          throw new Error("Login failed");
        }
      })
      .then((data) => {
        handleLoginSuccess(data);
        // Send token in subsequent requests
        fetchUserData(data.jwt);
      })
      .catch((error) => handleLoginError(error))
      .finally(() => setLoading(false)); // Set loading state to false
  };

  // Fetch user data with authentication token
  const fetchUserData = (token) => {
    fetch("https://capital-connect-api.onrender.com/users", {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`, // Include the token in the Authorization header
      },
    })
      .then((response) => {
        if (response.ok) {
          return response.json();
        } else {
          throw new Error("Error fetching user data");
        }
      })
      .then((user) => {
        // Store the user object in local storage
        localStorage.setItem("allUsers", JSON.stringify(user));
      })
      .catch((error) => {
        // Handle error fetching user data
        console.error(error);
      });
  };

  return (
    <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
      {error && <div className="text-red-500">{error}</div>}
      {successMessage && <div className="text-green-500">{successMessage}</div>}
      {loading ? (
        <div className="flex justify-center items-center">
          <ClipLoader color="#000" loading={true} size={35} /> {/* Render the ClipLoader component */}
        </div>
      ) : (
        <div className="-space-y-px">
          {fields.map((field) => (
            <Input
              key={field.id}
              handleChange={handleChange}
              value={loginState[field.id]}
              labelText={field.labelText}
              labelFor={field.labelFor}
              id={field.id}
              name={field.name}
              type={field.type}
              isRequired={field.isRequired}
              placeholder={field.placeholder}
            />
          ))}
        </div>
      )}

      <FormExtra />
      <FormAction handleSubmit={handleSubmit} text="Login" />
      <p className="italic text-sm text-center">capital-connect-booking-app v1.0</p>
    </form>
  );
}
