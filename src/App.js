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
import StudentEditProfile from './components/Students/Menu/EditProfile/StudentEditProfile';
import FlightSchedule from './components/Students/Menu/FlightSchedule';
import InstructorEditProfile from './components/Instructor/iMenu/EditProfile/InstructorEditProfile';
import InstructorSchedule from './components/Instructor/iMenu/DashBoard/InstructorSchedule';
import StudentPay from './components/Students/Menu/DashBoard/StudentPay';
import StudentHelp from './components/Students/Menu/DashBoard/StudentHelp';
import Help from './components/Instructor/iMenu/DashBoard/Help';
import Login from './components/Register/Login';
import { useEffect, useState } from 'react';




function App() {
  const [currentUser, setCurrentUser] = useState('')

  //Auto Login
  useEffect(() => {
    fetch("http://127.0.0.1:3000/auth")
    .then(res => {
      if(res.ok){
        res.json().then(user => setCurrentUser(user))
      }
    })
  }, [])

  // if(!currentUser) return <Login setCurrentUser= {setCurrentUser} />
  // else {
  //   if (currentUser.type == "Student")

  console.log(currentUser)
  // }
  return (
    <div>
      <div>

        <BrowserRouter>
          <Routes>
            <Route path="/" element={<LoginPage setCurrentUser= {setCurrentUser}/>} />
            <Route path="/signup" element={<SignupPage />} />
            <Route path='/admin' element={<Admin />} />
            <Route path="/student" element={<Students />} />
            <Route path="/studentmain" element={<StudentMain />} />
            <Route path="/studentdashboard" element={<StudentDashBoard />} />
            <Route path="/instructordashboard" element={<InstructorDashBoard />} />
            <Route path="/bookflight" element={<BookFlight />} />
            <Route path="/flightsummary-2" element={<FlightList />} />
            <Route path="/flightsummary" element={<FlightSummary />} />
            <Route path="/instructor" element={<Instructor />} />
            <Route path="/editstudentprofile" element={<StudentEditProfile />} />
            <Route path="/editinstructorprofile" element={<InstructorEditProfile />} />
            <Route path="/flightschedule" element={<InstructorSchedule />} />
            <Route path="/payment" element={<StudentPay />} />
            <Route path="/studenthelp" element={<StudentHelp />} />
            <Route path="/help" element={<Help />} />

          </Routes>
        </BrowserRouter>
      </div>
    </div>
  );
}

export default App;
