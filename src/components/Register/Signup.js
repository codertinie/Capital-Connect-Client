import { useState } from "react";
import { signupFields } from "./constants/formFields";
import FormAction from "./FormAction";
import Input from "./Input";
import { useNavigate } from "react-router-dom";

const fields = signupFields;
const initialFieldsState = {};
fields.forEach((field) => {
  initialFieldsState[field.id] = "";
});

export default function Signup() {
  const [signupState, setSignupState] = useState(initialFieldsState);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleChange = (event) => {
    setSignupState({
      ...signupState,
      [event.target.id]: event.target.value,
    });
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    createAccount();
  };

  const createAccount = async () => {
    setError("");

    if (signupState.password !== signupState["confirm-password"]) {
      setError("Passwords do not match.");
      return;
    }

    const userData = {
      username: signupState.username,
      email: signupState.email,
      password: signupState.password,
      password_confirmation: signupState["confirm-password"],
      type: signupState.type,
    };

    setLoading(true);
    try {
      const response = await fetch(
        "https://capital-connect-api.onrender.com/users",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify({ user: userData }),
        }
      );

      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.message || data.error || "Registration failed.");
      }

      // Registration succeeded. Send the user to the login page.
      navigate("/");
    } catch (requestError) {
      setError(requestError.message || "Unable to create your account.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
      {error && <div className="text-red-500" role="alert">{error}</div>}
      <div>
        {fields.map((field) => {
          if (field.type === "select") {
            return (
              <div key={field.id}>
                <label
                  htmlFor={field.labelFor}
                  className="block text-sm font-medium text-gray-700"
                >
                  {field.labelText}
                </label>
                <select
                  onChange={handleChange}
                  value={signupState[field.id]}
                  id={field.id}
                  name={field.name}
                  required={field.isRequired}
                  className="mt-1 block w-full py-2 px-3 border border-gray-300 bg-white rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-xs"
                >
                  <option value="">Choose an option</option>
                  {field.options.map((option) => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>
              </div>
            );
          }

          return (
            <Input
              key={field.id}
              handleChange={handleChange}
              value={signupState[field.id]}
              labelText={field.labelText}
              labelFor={field.labelFor}
              id={field.id}
              name={field.name}
              type={field.type}
              isRequired={field.isRequired}
              placeholder={field.placeholder}
            />
          );
        })}
        <button
          type="submit"
          disabled={loading}
          className="w-full mt-4 rounded-md bg-blue-600 py-2 px-4 text-white disabled:opacity-50"
        >
          {loading ? "Creating account..." : "Signup"}
        </button>
      </div>
    </form>
  );
}
