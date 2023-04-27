import React from 'react';
import { useParams } from 'react-router-dom';
import { Link } from 'react-router-dom';
import AdminData from '../../AdminData.json';
import Navbar from '../../Navbar';

const StudentCard = () => {
    const { id }  = useParams();
    const student = AdminData.students.filter((student) => student.id === id);
  return (
    <div className='pl-4 md:pl-60'>
    <Navbar />
    <div className="bg-white rounded-lg shadow-md pl-0 md:pl-16 p-6">
      <div className=" mb-4">

        <h1 className='text-9xl '><ion-icon name="person-circle-outline"></ion-icon></h1>
        <h3 className="text-lg font-medium">{student[0].name}</h3>
        {/* <p className="text-sm text-gray-500">{student[0].id}</p> */}
      </div>
      <div className="mb-4 border">
        <p className="text-gray-600">Email: {student[0].email}</p>
        <p className="text-gray-600">Gender: {student[0].gender}</p>
        <p className="text-gray-600">Year: {student[0].year}</p>
      </div>
      <Link to="/admindashboard" className="px-4 py-2 bg-blue-500 text-white rounded-lg shadow-md hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-500" >
        Back
      </Link>
    </div>
    </div>
  );
};

export default StudentCard;
