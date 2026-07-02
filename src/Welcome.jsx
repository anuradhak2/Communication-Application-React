import React from "react";
import { useNavigate } from "react-router-dom";


function Welcome() {
    const navigate = useNavigate();

    return (

        <div className="container text-center mt-5" >

            <h1 className="mb-4">Communication Application</h1>


            <h4 className="mb-4">Welcome to Users Module</h4>

            <div className="d-flex flex-column gap-3 align-items-center">

                <button
                    className="btn btn-info w-50"
                    onClick={() => navigate("/login")}
                >
                    Existing Users Login
                </button>

                <button
                    className="btn btn-success w-50"
                    onClick={() => navigate("/register")}
                >
                    New Users Register
                </button>

            </div>

        </div>


    );
}

export default Welcome;





