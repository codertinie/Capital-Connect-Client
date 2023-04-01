import './App.css';
import {
  BrowserRouter,
  Routes,
  Route,
} from "react-router-dom";
import LoginPage from './components/Register/pages/Login';
import SignupPage from './components/Register/pages/Signup';
import Students from './components/Students/Students';


function App() {
  return (
    <div >
    <div >
     <BrowserRouter>
        <Routes>
            <Route path="/" element={<LoginPage/>} />
            <Route path="/signup" element={<SignupPage/>} />
            <Route path="/student" element={<Students  />} />
        </Routes>
      </BrowserRouter>
    </div>
  </div>
  );
}

export default App;
