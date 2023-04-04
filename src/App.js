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
import StudentMain from './components/Students/StudentMain';
import StudentDashBoard from './components/Students/Menu/DashBoard/StudentDashBoard';
import BookFlight from './components/Students/Menu/BookFlight';
import Instructor from './components/Instructor/Instructor';
import InstructorDashBoard from './components/Instructor/iMenu/DashBoard/InstructorDashBoard';
import FlightSummary from './components/Instructor/iMenu/DashBoard/FlightSummary';
import FlightList from './components/Students/Menu/FlightList';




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
            <Route path="/studentmain" element={<StudentMain   />} />
            <Route path="/studentdashboard" element={<StudentDashBoard    />} />
            <Route path="/instructordashboard" element={<InstructorDashBoard       />} />
            <Route path="/bookflight" element={<BookFlight   />} />
            <Route path="/flightsummary-2" element={<FlightList    />} />
            <Route path="/flightsummary" element={<FlightSummary    />} />
            <Route path="/instructor" element={<Instructor   />} />
        </Routes>
      </BrowserRouter>
    </div>
  </div>
  );
}

export default App;
