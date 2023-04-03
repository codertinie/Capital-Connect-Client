import './App.css';
import {
  BrowserRouter,
  Routes,
  Route,
} from "react-router-dom";
import LoginPage from './components/Register/pages/Login';
import SignupPage from './components/Register/pages/Signup';
import Admin from './components/Admin/Admin';
import Students from './components/Students/Students';
import EditProfile from './components/Profile/EditProfile';



function App() {
  return (
    <div>
    <div>

     <BrowserRouter>
        <Routes>
            <Route path="/" element={<EditProfile/>} />
            <Route path="/signup" element={<SignupPage/>} />
            <Route path='/admin' element={<Admin />}/>
            <Route path="/student" element={<Students  />} />
        </Routes>
      </BrowserRouter>
    </div>
  </div>
  );
}

export default App;
