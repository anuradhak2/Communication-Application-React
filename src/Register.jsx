import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import axios from "axios";

function Register() {

  const register_api_url = "http://localhost:8080/api/saveuser";

  //  state
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const navigate = useNavigate();

  // handle register (API integrated)
  const handleRegister = async (e) => {
    e.preventDefault();

    // validation
    if (!name || !email || !password || !confirmPassword) {
      alert("All fields are required");
      return;
    }

    if (password !== confirmPassword) {
      alert("Passwords do not match");
      return;
    }

    try {
      const newUser = {
        name,
        email,
        password
      };

      //  API CALL
      const response = await axios.post(register_api_url, newUser);

      console.log("Registered user:", response.data);

      // redirect on success
      navigate("/register-success");

    } catch (error) {

      console.error(error);

      //  show backend error message (from ErrorResponse)
      if (error.response && error.response.data) {
        alert(error.response.data.message);
      } else {
        alert("Registration failed. Please try again.");
      }
    }
  };

  return (
    <div>
      <h1 align="center" className="mb-4">Communication Application</h1>
      <h6 align="center" className="mb-4">Welcome to Registration Page  <Link to="/">Home</Link></h6>
    <div className="container d-flex justify-content-center align-items-center vh-200">

      <div className="card p-4" style={{ width: "320px" }}>

        <h3 className="text-center mb-3">Register</h3>

        <form onSubmit={handleRegister}>

          <div className="mb-3">
            <label>Full Name</label>
            <input
              type="text"
              className="form-control"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </div>

          <div className="mb-3">
            <label>Email</label>
            <input
              type="email"
              className="form-control"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          <div className="mb-3">
            <label>Password</label>
            <input
              type="password"
              className="form-control"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>
          <div className="mb-3">
            <label>Confirm Password</label>
            <input
              type="password"
              className="form-control"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
            />
          </div>
          <button type="submit" className="btn btn-success w-100">
            Register
          </button>
        </form>
      </div>
    </div>
     </div>
  );
}

export default Register;