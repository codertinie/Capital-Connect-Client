import StudentMain from "./StudentMain";
// import StudentNavBar from "./StudentNavBar";
import { StudentSideBar } from "./StudentSideBar";

const Students = () => {
  return (
  <>
  {/* <StudentNavBar /> */}
  <StudentSideBar/>
  <StudentMain />
  </> );
}

export default Students;