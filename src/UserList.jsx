import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

function UserList() {

  const users_api_url = `http://localhost:8080/api/user`;
  const delete_api_url = `http://localhost:8080/api/delete`;

  const navigate = useNavigate();

  const [users, setUsers] = useState([]);

  const [selectedUserId, setSelectedUserId] = useState(null); // for deletion

  //  Load users from localStorage
  /*useEffect(() => {
    const storedUsers = JSON.parse(localStorage.getItem("users")) || [];
    setUsers(storedUsers);
  }, []);*/

  useEffect(() => {
    fetchUser();
  }, []);

  //  API CALL
  const fetchUser = async () => {
    try {
      const response = await axios.get(users_api_url);
      console.log("Login user:", response.data);
      setUsers(response.data);

    } catch (error) {
      console.error("Error fectching userslist ", error);
    }
  };


  const confirmOk = async () => {
    try {
      console.log("confirm clicked");
      await axios.delete(`${delete_api_url}/${selectedUserId}`);
      fetchUser();
      window.location.reload(); // reload browser
    } catch (error) {
      console.error("Delete failed", error);
    }
  };


  const openDeleteModal = (id) => {
    setSelectedUserId(id);
  };

  const handleEdit = (id) => {
    //localStorage.setItem("editIndex", index);
    navigate(`/edit-user/${id}`);
  };

  return (
    <div >
      <h3>Users</h3>
      <table className="table table-bordered text-center" >
        <thead>
          <tr>
            <th>Name</th>
            <th>User Email ID</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>

          {users.length === 0 ? (
            <tr>
              <td colSpan="3">No users found</td>
            </tr>
          ) : (
            users.map((user, index) => (
              <tr key={user.id}>
                <td>{user.name}</td>
                <td>{user.email}</td>
                <td>
                  <button className="btn btn-sm btn-primary me-2"
                    onClick={() => handleEdit(user.id)} >
                    Edit
                  </button>

                  <button className="btn btn-sm btn-danger" data-bs-toggle="modal"
                    data-bs-target="#deleteModal"
                    onClick={() => openDeleteModal(user.id)}>
                    Delete
                  </button>
                </td>
              </tr>
            ))
          )}

        </tbody>
      </table>

      <div className="modal fade" id="deleteModal" tabIndex="-1" aria-labelledby="exampleModalLabel" aria-hidden="true">
        <div className="modal-dialog">
          <div className="modal-content">
            <div className="modal-header">
              <h1 className="modal-title fs-5" id="exampleModalLabel">Confirm user deletion</h1>
              <button type="button" className="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
            </div>
            <div className="modal-body">
              Are you sure?
            </div>
            <div className="modal-footer">
              <button type="button" className="btn btn-primary" onClick={confirmOk}>OK</button>
              <button type="button" className="btn btn-secondary" data-bs-dismiss="modal">Cancel</button>
            </div>
          </div>
        </div>
      </div>


    </div>
  );
}

export default UserList;
