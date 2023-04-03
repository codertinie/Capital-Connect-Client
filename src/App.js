import './App.css';
import {
  BrowserRouter,
  Routes,
  Route,
} from "react-router-dom";
import LoginPage from './components/Register/pages/Login';
import SignupPage from './components/Register/pages/Signup';
import Students from './components/Students/Students';
import StudentMain from './components/Students/StudentMain';
import StudentDashBoard from './components/Students/Menu/DashBoard/StudentDashBoard';
import BookFlight from './components/Students/Menu/BookFlight';

import Instructor from './components/Instructor/Instructor';
import InstructorDashBoard from './components/Instructor/iMenu/DashBoard/InstructorDashBoard';
import FlightSummary from './components/Instructor/iMenu/DashBoard/FlightSummary';
import FlightList from './components/Students/Menu/FlightList';


function App() {
  return (
    // <div className="min-h-full h-screen flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
    <div>
    {/* <div className="max-w-md w-full space-y-8"> */}
    <div>
     <BrowserRouter>
        <Routes>
            <Route path="/" element={<LoginPage/>} />
            <Route path="/signup" element={<SignupPage/>} />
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
