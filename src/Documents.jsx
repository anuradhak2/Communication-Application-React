import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

function Documents() {

  const [label, setLabel] = useState("");
  const [file, setFile] = useState(null);
  const [documents, setDocuments] = useState([]);

  const [selectedDocumentId, setSelectedDocumentId] =
    useState(null);

  useEffect(() => {
    fetchDocuments();
  }, []);

  const fetchDocuments = async () => {

    try {
      const response = await axios.get(
        "http://localhost:8080/api/document"
      );
      setDocuments(response.data);
    } catch (error) {
      console.error("Error fetching documents", error);
    }
  };

  const handleUpload = async () => {

    if (!file) {
      alert("Select a file");
      return;
    }

    const loggedUser =
      JSON.parse(localStorage.getItem("loggedUser"));

    const formData = new FormData();

    formData.append("label", label);
    formData.append("uploadedBy", loggedUser.email);
    formData.append("file", file);

    try {

      await axios.post(
        "http://localhost:8080/api/upload",
        formData
      );

      alert("Uploaded Successfully");

      fetchDocuments();
      setLabel("");
      setFile(null);

    } catch (error) {

      console.error(error);
      alert("Upload Failed");
    }
  };

  const openDeleteModal = (id) => {
    setSelectedDocumentId(id);
  };

  const confirmDelete = async () => {

    try {

      await axios.delete(
        `http://localhost:8080/api/document/${selectedDocumentId}`
      );
      fetchDocuments();
    } catch (error) {

      console.error(error);
    }
  };

  return (
    <div>

      <h3>Manage Documents</h3>

      <h5 className="mt-3">My Uploads</h5>

      <table className="table table-bordered mt-2">

        <thead>
          <tr>
            <th>Label</th>
            <th>File Name</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>

          {documents.length === 0 ? (

            <tr>
              <td colSpan="3">
                No uploads found
              </td>
            </tr>

          ) : (
            documents.map((doc) => (

              <tr key={doc.id}>
                <td>{doc.label}</td>
                <td>{doc.fileName}</td>

                <td>

                  <button
                    className="btn btn-danger btn-sm"
                    data-bs-toggle="modal"
                    data-bs-target="#deleteDocumentModal"
                    onClick={() => openDeleteModal(doc.id)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
      <div
        className="modal fade"
        id="deleteDocumentModal"
        tabIndex="-1"
      >
        <div className="modal-dialog">
          <div className="modal-content">

            <div className="modal-header">
              <h5 className="modal-title">
                Confirm Document Deletion
              </h5>

              <button
                type="button"
                className="btn-close"
                data-bs-dismiss="modal"
              ></button>
            </div>

            <div className="modal-body">
              Are you sure you want to delete this document?
            </div>

            <div className="modal-footer">

              <button
                type="button"
                className="btn btn-danger"
                onClick={confirmDelete}
                data-bs-dismiss="modal"
              >
                Delete
              </button>

              <button
                type="button"
                className="btn btn-secondary"
                data-bs-dismiss="modal"
              >
                Cancel
              </button>

            </div>

          </div>
        </div>
      </div>

      <div
        className="modal fade"
        id="uploadModal"
        tabIndex="-1"
      >
        <div className="modal-dialog">
          <div className="modal-content">

            <div className="modal-header">
              <h5 className="modal-title">
                Upload Document
              </h5>

              <button
                type="button"
                className="btn-close"
                data-bs-dismiss="modal"
              ></button>
            </div>

            <div className="modal-body">

              <label>Label</label>

              <input
                type="text"
                className="form-control mb-3"
                value={label}
                onChange={(e) => setLabel(e.target.value)}
              />

              <label>Select File</label>

              <input
                type="file"
                className="form-control"
                onChange={(e) => setFile(e.target.files[0])}
              />

            </div>

            <div className="modal-footer">

              <button
                className="btn btn-primary"
                onClick={handleUpload}
                data-bs-dismiss="modal"
              >
                Upload
              </button>

              <button
                className="btn btn-secondary"
                data-bs-dismiss="modal"
              >
                Cancel
              </button>

            </div>

          </div>
        </div>
      </div>

      <button className="btn btn-success mt-3"
        data-bs-toggle="modal"
        data-bs-target="#uploadModal"
      >
        + Add Upload
      </button>

    </div>
  );
}

export default Documents;
