import React, {useState, useEffect} from "react";
import Navbar from "../../Navbar";
import AddUsers from "./AddUsers";
import CountUsers from "./CountUsers";
import ListInstructors from "./ListInstructors";
import ListStudents from "./ListStudents";

const AdminDashboard = () => {
  const [students, setStudents] = useState([]);
  const[instructors, setInstructors] = useState([]);

  // count-students
  useEffect(() => {
    fetch("https://cc-api-ku90.onrender.com/students")
      .then((resp) => resp.json())
      .then((data) => {
        console.log(data);
        setStudents(data);
      });
  }, []);
  const data1 = students.map((student) => ({
    id: student.id,
    name: `${student.first_name} ${student.last_name}`,
    email: student.email,
    gender: student.gender,
    phone_number: student.phone_number,
  }));

  // instructors
  useEffect(() => {
    fetch("https://cc-api-ku90.onrender.com/instructors")
    .then(resp => resp.json())
    .then((data) => {
      console.log(data)
      setInstructors(data)
    })
  },[])

    const data2 = instructors.map((instructor) => ({
        id: instructor.id,
        name: `${instructor.first_name} ${instructor.last_name}`,
        email:instructor.email,
        gender: instructor.gender
      }));



  return (
    <div>
      <Navbar />
      <div className="md:pl-64 flex bg-gray-200">
        <div className="w-3/4 space-y-16 px-8">
          <ListStudents />
          <ListInstructors />
        </div>

        <div className="  w-1/2 ">
          <div className="fixed w-1/4 ml-24 top-16 ">
          <AddUsers/>
          <div className="mt-16">
            <CountUsers students={data1} instructors={data2}/>
          </div>
          </div>

        </div>

      </div>
    </div>
  );
};

export default AdminDashboard;
