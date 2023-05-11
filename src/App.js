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
import EditProfile from './components/Profile/StudentPersonal';
import StudentMain from './components/Students/StudentMain';
import StudentDashBoard from './components/Students/Menu/DashBoard/StudentDashBoard';
import Instructor from './components/Instructor/Instructor';
import InstructorDashBoard from './components/Instructor/iMenu/DashBoard/InstructorDashBoard';
import FlightSummary from './components/Instructor/iMenu/DashBoard/FlightSummary';
import FlightList from './components/Students/Menu/FlightList';
import StudentEditProfile from './components/Students/Menu/EditProfile/StudentEditProfile';
// import FlightSchedule from './components/Students/Menu/FlightSchedule';
import InstructorEditProfile from './components/Instructor/iMenu/EditProfile/InstructorEditProfile';
import InstructorSchedule from './components/Instructor/iMenu/DashBoard/InstructorSchedule';
import StudentPay from './components/Students/Menu/DashBoard/StudentPay';
import StudentHelp from './components/Students/Menu/DashBoard/StudentHelp';
import Help from './components/Instructor/iMenu/DashBoard/Help';

import BookingFlight from './components/Students/Menu/Booking/BookingFlight';
import AdminDashboard from './components/Admin/AdminMenu/DashBoard/AdminDashboard';
// import SchedulesTable from './components/Admin/MuiTable';
import Bookings from './components/Admin/Bookings';


import StudentProfileControl from './components/Profile/StudentProfileControl';
import ListStudents from './components/Admin/AdminMenu/DashBoard/ListStudents';
import StudentCard from './components/Admin/AdminMenu/DashBoard/StudentCard';
import InstructorCard from './components/Admin/AdminMenu/DashBoard/InstructorCard';
import WeatherApp from './components/Weather/WeatherApp';
import SchedulesTable from './components/Admin/SchedulesTable';





function App() {
  const data = "hellooooo"
  const box = "A big box"
  return (
    <div>
    <div>

     <BrowserRouter>
        <Routes>
            <Route path="/" element={<LoginPage/>} />
            <Route path="/signup" element={<SignupPage/>} />
            <Route path='/admin' element={<Admin />}/>
            <Route path="/student" element={<Students  />} />
            <Route path="/studentmain" element={<StudentMain    />} />
            <Route path="/studentdashboard" element={<StudentDashBoard    />} />
            <Route path="/instructordashboard" element={<InstructorDashBoard       />} />
            <Route path="/flightsummary-2" element={<FlightList    />} />
            <Route path="/flightsummary" element={<FlightSummary    />} />
            <Route path="/instructor" element={<Instructor   />} />
            {/* <Route path="/editstudentprofile" element={<StudentEditProfile   />} /> */}
            <Route path="/editinstructorprofile" element={<InstructorEditProfile      />} />
            <Route path="/editstudentprofile" element={<StudentProfileControl     />} />
            <Route path="/flightschedule" element={<InstructorSchedule   />} />
            <Route path="/payment" element={<StudentPay   />} />
            <Route path="/studenthelp" element={<StudentHelp   />} />
            <Route path="/help" element={<Help   />} />
            <Route path="/bookingflight" element={<BookingFlight    />} />
            <Route path="/admindashboard" element={<AdminDashboard     />} />
            <Route path="/flightshedules" element={<SchedulesTable        />} />
            <Route path="/bookings" element={<Bookings       />} />
            <Route path="/studentid/:id" element={<StudentCard        />} />
            <Route path="/instructorid/:id" element={<InstructorCard        />} />
            <Route path="/liststudents" element={<ListStudents       />} />
            <Route path="/weather" element={<WeatherApp greeting={data}    />} />



        </Routes>
      </BrowserRouter>
    </div>
  </div>
  );
}

export default App;
