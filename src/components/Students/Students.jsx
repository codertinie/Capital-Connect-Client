import StudentMain from "./StudentMain";
// import StudentNavBar from "./StudentNavBar";
import { StudentSideBar } from "./StudentSideBar";

const Students = () => {
  // to access the user object in a different component
  const user = JSON.parse(localStorage.getItem("user"));

  console.log(user);

  //return to login if user not found or not a student
  if (!user || user.type !== "Student") {
    window.location.href = "/";
    return null;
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
