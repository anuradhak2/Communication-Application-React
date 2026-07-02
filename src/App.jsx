import React from 'react';
import { useState } from 'react'
import Welcome from './Welcome'
import Login from './Login'
import Register from './Register'
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Loginsuccessful from './LoginSuccessful';
import RegistrationSuccess from './RegistrationSuccess';
import Nav from "./Nav";
import UserList from "./UserList";
import EditUser from "./EditUser";
import GroupChat from "./GroupChat";
import Documents from "./Documents";

class App extends React.Component {

    render() {
        console.log("State is", this.state);
        console.log("App render lifecycle ...2");
        return (

            <BrowserRouter>
                <Routes>
                    <Route path="/" element={<Welcome />} />
                    <Route path="/login" element={<Login />} />
                    <Route path="/register" element={<Register />} />

                    {/* Pages WITH NAV BAR */}
                    <Route path="/" element={<Nav />}>

                        <Route path="login-success" element={<Loginsuccessful />} />
                        <Route path="register-success" element={<RegistrationSuccess />} />

                        <Route path="user-list" element={<UserList />} />
                        <Route path="/edit-user/:id" element={<EditUser />} />

                        <Route path="chat" element={<GroupChat />} />
                        <Route path="documents" element={<Documents />} />

                    </Route>

                </Routes>
            </BrowserRouter>

        );
    }
}
export default App;