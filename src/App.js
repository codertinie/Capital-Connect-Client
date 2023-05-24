import './App.css';
import {
  BrowserRouter,
  Routes,
  Route,
} from "react-router-dom";
import LoginPage from './components/Register/pages/Login';
import SignupPage from './components/Register/pages/Signup';
import Admin from './components/Admin/Admin';
import StudentDashBoard from './components/Students/Menu/DashBoard/StudentDashBoard';
import Instructor from './components/Instructor/Instructor';
import InstructorDashBoard from './components/Instructor/iMenu/DashBoard/InstructorDashBoard';


import InstructorSchedule from './components/Instructor/iMenu/DashBoard/InstructorSchedule';
import StudentPay from './components/Students/Menu/DashBoard/StudentPay';
import StudentHelp from './components/Students/Menu/DashBoard/StudentHelp';


import BookingFlight from './components/Students/Menu/Booking/BookingFlight';
import AdminDashboard from './components/Admin/AdminMenu/DashBoard/AdminDashboard';
// import SchedulesTable from './components/Admin/MuiTable';
import Bookings from './components/Admin/Bookings';


import StudentProfileControl from './components/Profile/StudentProfileControl';
import InstructorProfileControl from './components/Profile/InstructorProfileControl';
import ListStudents from './components/Admin/AdminMenu/DashBoard/ListStudents';
import StudentCard from './components/Admin/AdminMenu/DashBoard/StudentCard';
import InstructorCard from './components/Admin/AdminMenu/DashBoard/InstructorCard';
import WeatherApp from './components/Weather/WeatherApp';
import SchedulesTable from './components/Admin/SchedulesTable';
import ListInstructors from './components/Admin/AdminMenu/DashBoard/ListInstructors';
import BookingsTable from './components/Students/Menu/Booking/BookingsTable';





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
            <Route path="/studentdashboard" element={<StudentDashBoard    />} />
            <Route path="/instructordashboard" element={<InstructorDashBoard       />} />

            <Route path="/instructor" element={<Instructor   />} />
            {/* <Route path="/editstudentprofile" element={<StudentEditProfile   />} /> */}
            <Route path="/editinstructorprofile" element={<InstructorProfileControl       />} />
            <Route path="/editstudentprofile" element={<StudentProfileControl     />} />
            <Route path="/flightschedule" element={<InstructorSchedule   />} />
            <Route path="/payment" element={<StudentPay   />} />

            <Route path="/bookingflight" element={<BookingFlight    />} />
            <Route path="/admindashboard" element={<AdminDashboard     />} />
            <Route path="/flightshedules" element={<SchedulesTable        />} />
            <Route path="/bookings" element={<Bookings       />} />
            <Route path="/studentid/:id" element={<StudentCard        />} />
            <Route path="/instructorid/:id" element={<InstructorCard        />} />
            <Route path="/liststudents" element={<ListStudents       />} />
            <Route path="/weather" element={<WeatherApp greeting={data}    />} />
            <Route path="/liststudents" element={<ListStudents />} />
            <Route path="/listinstructors" element={<ListInstructors  />} />
            <Route path="/bookingstable" element={<BookingsTable   />} />



        </Routes>
      </BrowserRouter>
    </div>
  </div>
  );
}

export default App;
