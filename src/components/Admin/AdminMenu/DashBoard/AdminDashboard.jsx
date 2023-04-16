import React from 'react'
import Navbar from '../../Navbar'
import ListInstructors from './ListInstructors'
import ListStudents from './ListStudents'


const AdminDashboard = () => {
  return (
    <div>
        <Navbar  />
        <ListStudents />
        <ListInstructors />
    </div>
  )
}

export default AdminDashboard