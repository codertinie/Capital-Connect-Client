import { useState } from 'react';
import { signupFields } from './constants/formFields'; 
import FormAction from './FormAction';
import Input from './Input';
import { useNavigate } from 'react-router-dom';




const fields=signupFields;
let fieldsState={};

fields.forEach(field => fieldsState[field.id]='');

export default function Signup(){
  const [signupState,setSignupState]=useState(fieldsState);
  // const [user, setUser] = useState({})
  const navigate = useNavigate()

  const handleChange=(e)=>setSignupState({...signupState,[e.target.id]:e.target.value});

  const handleSubmit=(e)=>{
    e.preventDefault();
    console.log(signupState)
    createAccount()
  }

  //handle Signup API Integration here
  const createAccount = () => {
    const userData = {
      ...signupState,
      password: signupState['password'],
      password_confirmation: signupState['confirm-password']
    };
    fetch('https://cc-api-ku90.onrender.com/users', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: "application/json",
      },
      body: JSON.stringify({ user: userData })
    })
      .then(response => response.json())
      .then((data) => {
        console.log(data)
        //save the token to local storage for future access
        // localStorage.setItem("jwt", data.token)
        //save the user in a state to login the user
        // setUser(data.user)
      })
      .catch(error => console.error(error));
      navigate("/")
  };
  
   

    return(
        <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
        <div className="">
        {
                fields.map(field => {
                  if (field.type === "select") {
                    return (
                      <div key={field.id}>
                        <label htmlFor={field.labelFor} className="block text-sm font-medium text-gray-700">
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
                          {field.options.map(option => (
                            <option key={option.value} value={option.value}>{option.label}</option>
                          ))}
                        </select>
                      </div>
                    )
                  } else {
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
                            )
                          }
                        })
                      }
          <FormAction handleSubmit={handleSubmit} text="Signup" />
        </div>

         

      </form>
    )
}