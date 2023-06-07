import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { Link } from "react-router-dom";
import AdminData from "../../AdminData.json";
import Navbar from "../../Navbar";

const StudentCard = () => {
  const [instructor, setInstructor] = useState([])
  const { id } = useParams();

  console.log("Component rendered"); // new console.log statement

  console.log(id)

  useEffect(() => {
    fetch(`https://cc-api-ku90.onrender.com/instructors/${id}`)
    .then(resp => resp.json())
    .then((data) => {

      setInstructor(data)
    })
    .catch((error) => {
      console.log(error)
    })
  },[id])



  return (
    <div className="pl-4 md:pl-60">
      <Navbar />
      <div className="bg-white rounded-lg shadow-md grid grid-cols-3 pl-0 md:pl-16 p-6">
        {/* personal Details */}
        <div className="p-8 bord">
          <div className=" mb-4">
            <h1 className="text-9xl ">
              <ion-icon name="person-circle-outline"></ion-icon>
            </h1>
            <h3 className="text-lg font-bold">{`${instructor.first_name} ${instructor.last_name}`}</h3>
          </div>
          <div className="mb-4 px-4 py-8 bord border-black">
            <p className="">Email: <span className="text-blue-400">{instructor.email}</span></p>
            <p className="">Gender: <span className="text-blue-400">{instructor.gender}</span></p>
            <p className="">Birthday: <span className="text-blue-400">{instructor.birthday}</span> </p>
          </div>
        </div>

        {/* Flight Availability */}
       <div className="border-r">
       <h1 className="py-4 pl-16 border-b font-bold">{`${instructor.first_name} ${instructor.last_name}`} Eligibility</h1>
       <div className="p-16 pt-40  border-r">

          <div className="border border-black p-8">
            <p>ID/Passport:<span className="text-yellow-400">{instructor.id_number}</span></p>
            <p>License: <span className="text-yellow-400">{instructor.license}</span>  </p>
            <p>Phone Number:<span className="text-yellow-400 ">{instructor.phone_number}</span>   </p>
          </div>
        </div>
       </div>

        {/* Bookings */}
        <div className="">
          <h1 className="py-4 pl-16 border-b font-bold">{`${instructor.first_name} ${instructor.last_name}`} Bookings</h1>
          <div className="p-16 pt-40   ">
            <div className="border border-black p-8">
              <p>Today's Flights:</p>
              <p>Upcoming Flights:</p>
              <p>Total Flights:</p>
            </div>
          </div>
        </div>
        <Link
          to="/listinstructors"
          className="px-4 py-2 bg-blue-900 text-white text-center mt-32  col-span-4 shadow-md hover:bg-blue-600 hover:text-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          Back
        </Link>
      </div>
    </div>
  );
};

export default StudentCard;
