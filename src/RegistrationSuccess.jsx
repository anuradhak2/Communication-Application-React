
import React from "react";
import { useNavigate } from "react-router-dom";
import { Outlet, Link } from "react-router-dom";

function RegistrationSuccess() {

  const navigate = useNavigate();

  return (
    <div className="container text-center mt-5">

      <p>Thank you for your registration</p>
      <Link to="/">Home</Link> |  <Link to="/login">Login</Link>

    </div>
  );
}

export default RegistrationSuccess;
