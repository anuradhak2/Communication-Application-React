import { useState } from 'react'
import Welcome from './Welcome'
import Login from './Login'
import Loginsuccessful from './LoginSuccessful'
import Register from './Register'
import RegistrationSuccessful from './RegistrationSuccessful' 
import Users from './Users'
import EditUser from './EditUser'
import GroupChat from './GroupChat'
import MyUploads from './MyUploads'
import SharedUploads from './SharedUploads'




function App() {
  
  return (
    <div>
      <Welcome />
      <Login />
      <Loginsuccessful />
      <Register />
      <RegistrationSuccessful />
      <Users />
      <EditUser />
      <GroupChat />
      <MyUploads />
      <SharedUploads />


    </div>
  )
}

export default App
