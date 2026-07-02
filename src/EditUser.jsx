import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import axios from "axios";


function EditUser() {

  const { id } = useParams();  // get id from params hook
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const get_api_url = `http://localhost:8080/api/user/${id}`;
  const update_api_url = `http://localhost:8080/api/user/${id}`;

  //  Load existing user data

  useEffect(() => {
    fetchUser();
  }, []);

  const fetchUser = async () => {
    try {
      const response = await axios.get(get_api_url);

      setName(response.data.name);
      setEmail(response.data.email);

    } catch (error) {
      console.error("Error loading user", error);
    }
  };


  // Update user using PUT API
  const handleSave = async () => {
    try {
      const updatedUser = {
        name,
        email,
        password
      };

      await axios.put(update_api_url, updatedUser);

      navigate("/user-list");

    } catch (error) {
      console.error("Update failed", error);
    }
  };

  return (
    <div className="mt-4">

      <h3>Edit User Information</h3>

      <div className="mt-3">
        <label>Full Name</label>
        <input
          type="text"
          className="form-control mb-2"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <label>Email</label>
        <input
          type="email"
          className="form-control mb-3"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />


        <label>Password</label>
        <input
          type="password"
          className="form-control mb-3"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />


        <button className="btn btn-success" onClick={handleSave}>
          Save
        </button>

      </div>

    </div>
  );
}

export default EditUser;
