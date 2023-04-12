import { useState } from "react";
import { loginFields } from "./constants/formFields";
import FormAction from "./FormAction";
import FormExtra from "./FormExtra";
import Input from "./Input";

const fields = loginFields;
let fieldsState = {};
fields.forEach(field => fieldsState[field.id] = '')

export default function Login() {
  const [loginState, setLoginState] = useState(fieldsState)
  const [errorMessage, setErrorMessage] = useState(null)

  const handleChange = (e) => {
    setLoginState({ ...loginState, [e.target.id]: e.target.value })
  }
  
  const handleLogin = (e) =>{
    e.preventDefault();
    // console.log(loginState)
    authenticateUser();
  }

  // handle Login API Integration
  const authenticateUser = () => {
    fetch('http://127.0.0.1:3000/login', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(loginState)
    })
    .then(response => {
      if (!response.ok) {
        throw new Error('Failed to authenticate')
      } else {
        response.json().then(user => {
          switch (user.type) {
            case 'Admin':
              window.location.href = '/admin';
              break;
            case 'Instructor':
              window.location.href = '/instructor';
              break;
            case 'Student':
              window.location.href = '/student';
              break;
            default:
              // Handle unknown user type
              break;
          }
        });
      }
    })
    .catch(error => {
      setErrorMessage('Invalid credentials')
    });
  }
  

  return (
    <form className="mt-8 space-y-6" onSubmit={handleLogin}>
      <div className="-space-y-px">
        {
          fields.map(field =>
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
          )
        }
      </div>

      <FormExtra />
      <FormAction handleSubmit={handleLogin} text="Login"/>
    </form>
  )
} 