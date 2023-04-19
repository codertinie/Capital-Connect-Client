import StudentMain from "./StudentMain";
// import StudentNavBar from "./StudentNavBar";
import { StudentSideBar } from "./StudentSideBar";

const Students = () => {
  // to access the user object in a different component
  const user = JSON.parse(localStorage.getItem("user"));

  console.log(user);

  //return to login if user not found
  if (!user) {
    window.location.href = "/";
  }

  return (
    <>
      {/* <StudentNavBar /> */}
      <StudentSideBar />
      <StudentMain />
    </>
  );
};

export default Students;
