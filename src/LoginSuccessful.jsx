import React from "react";
import { useNavigate } from "react-router-dom";

function LoginSuccess() {

  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("loggedUser"));

  return (
    <div className="container text-center mt-5">
      <h2>Login Successful</h2>
      <h4>Welcome ! {user.name}</h4>
      <button
        className="btn btn-primary mt-3"
        onClick={() => navigate("/")} >
        Home
      </button>
    </div>
  );
}
export default LoginSuccess;



