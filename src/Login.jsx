import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import axios from "axios";

function Login() {
  const login_api_url = "http://localhost:8080/api/login";

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const navigate = useNavigate();

  // Login button
  const handleLogin = async (e) => {
    e.preventDefault();

    // Validation for login
    if (email === "" || password === "") {
      alert("Please enter all fields");
      return;
    }
    try {
      const loginUser = {
        email,
        password
      };

      //  API CALL
      const response = await axios.post(login_api_url, loginUser);
      console.log("Login user:", response.data);

      localStorage.setItem(
        "loggedUser",
        JSON.stringify(response.data)
      );

      navigate("/login-success"); // redirect on success

    } catch (error) {
      console.error(error);
      //  show backend error message (from ErrorResponse)
      if (error.response && error.response.data) {
        alert(error.response.data.message);
      } else {
        alert("Login failed. Please try again.");
      }
    }

    // Store user in localStorage
    //  const user = { email, password, name };
    // localStorage.setItem("loggedUser", JSON.stringify(user));
    // console.log("Logged in user:", user);
    // Navigate to success page

  };

  return (
    <div>
      <h1 align="center" className="mb-4">Communication Application</h1>
      <h6 align="center" className="mb-4">Welcome to Login Page  <Link to="/">Home</Link></h6>


      <div className="container d-flex justify-content-center align-items-center vh-200">

        <div className="card p-4" style={{ width: "300px" }}>

          <h3 className="text-center mb-3">Login</h3>

          <form onSubmit={handleLogin}>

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

            <button type="submit" className="btn btn-info w-100">
              Login
            </button>

          </form>
        </div>

      </div>
    </div>
  );
}

export default Login;





