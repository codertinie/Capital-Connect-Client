import { useState } from "react";
import { loginFields } from "./constants/formFields";
import FormAction from "./FormAction";
import Input from "./Input";
import { ClipLoader } from "react-spinners";
import { apiFetch } from "../../api";

const initialState = Object.fromEntries(loginFields.map((field) => [field.id, ""]));

export default function Login() {
  const [loginState, setLoginState] = useState(initialState);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (event) => {
    setLoginState((previous) => ({ ...previous, [event.target.id]: event.target.value }));
  };

  const authenticateUser = async () => {
    setError("");
    setLoading(true);
    try {
      const response = await apiFetch("/login", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ user: loginState }),
      });
      const data = await response.json().catch(() => ({}));
      if (!response.ok || !data.jwt || !data.user) {
        throw new Error(data.message || data.error || "Invalid email or password. Please try again.");
      }
      if (!["Admin", "Instructor", "Student"].includes(data.user.type)) {
        throw new Error("This account does not have an authorised portal role.");
      }

      localStorage.setItem("jwt", data.jwt);
      localStorage.setItem("user", JSON.stringify(data.user));
      const destinations = {
        Admin: "/admin",
        Instructor: "/instructordashboard",
        Student: "/studentdashboard",
      };
      window.location.replace(destinations[data.user.type]);
    } catch (err) {
      setError(err.message || "Unable to sign in. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!loading) authenticateUser();
  };

  return (
    <form className="cc-auth-form" onSubmit={handleSubmit}>
      {error && <div className="cc-auth-error" role="alert">{error}</div>}
      <div>
        {loginFields.map((field) => (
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
      {loading && <div className="cc-auth-loading"><ClipLoader color="#174a91" loading size={28} /></div>}
      <FormAction text="Sign in" disabled={loading} loading={loading} />
    </form>
  );
}
