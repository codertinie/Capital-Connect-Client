import React from "react";
import { useParams } from "react-router-dom";
import { Link } from "react-router-dom";
import AdminData from "../../AdminData.json";
import Navbar from "../../Navbar";

const InstructorCard = () => {
  const { id } = useParams();
  const instructor = AdminData.instructors.filter(
    (instructor) => instructor.id === id
  );
  return (
    <div className="pl-4 md:pl-60">
      <Navbar />
      <div className="bg-white rounded-lg shadow-md p-6  ">
        <div className=" mb-4 pl-0 md:pl-16 ">
          <h1 className="text-9xl ">
            <ion-icon name="person-circle-outline"></ion-icon>
          </h1>
          <h3 className="text-lg font-medium">{instructor[0].name}</h3>
          <p className="text-sm text-gray-500">{instructor.id}</p>
        </div>
        <div className="mb-4 border">
          <p className="text-gray-600">Email: {instructor[0].email}</p>
          <p className="text-gray-600">Gender: {instructor[0].gender}</p>
          {/* <p className="text-gray-600">Year: {instructor[0].year}</p> */}
        </div>
        <Link
          to="/admindashboard"
          className="px-4 py-2 bg-blue-500 text-white rounded-lg shadow-md hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          Back
        </Link>
      </div>
    </div>
  );
};

export default InstructorCard;
