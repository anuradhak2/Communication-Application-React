import { Outlet, Link } from "react-router-dom";

import React from "react";



function Nav() {
  return (
    <div className="d-flex justify-content-center">

      {/* ✅ Fixed width container */}
      <div style={{ width: "60%" }}>

        {/* Header */}
        <div className="text-center mt-2">
          <h5>Communication Application</h5>
        </div>

        {/* Menu */}
        <div className="d-flex gap-2" align="center" style={{ justifyContent: "center" }}>

          <Link className="btn btn-primary mt-3" to="/chat">
            Group Chat
          </Link>

          <Link className="btn btn-primary mt-3" to="/user-list">
            Manage Users
          </Link>

          {<Link className="btn btn-primary mt-3" to="/documents">
            Manage Documents
          </Link>}

          <Link className="btn btn-primary mt-3" to="/">
            Logout
          </Link>

        </div>

        {/* ✅ Page content (same width) */}
        <div className="mt-3">
          <Outlet />
        </div>

      </div>

    </div>
  );
}

export default Nav;



