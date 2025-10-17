import React from "react";
import { Link } from "react-router-dom";
import axios from "axios";
//import 'bootstrap/dist/css/bootstrap.min.css';
function Nav() {
  return (
    <div>
      <div className="row align-items-center">
        <div className="col-md-3">
          <img
            src="https://www.shutterstock.com/image-photo/online-voting-hand-hologram-ballot-260nw-1854506803.jpg"
            style={{ width: "103.6%", height: "200px" }}
          />
        </div>
        <div
          className="col-md-6"
          style={{ backgroundColor: "black", color: "white" }}
        >
          <center>
            <h2 style={{ marginTop: "35px" }}>Online Voting System</h2>
          </center>
          <br />
          <center>
            <h3>Voting At Your Home</h3>
          </center>
        </div>
        <div className="col-md-3">
          <img
            src="https://electionbuddy.com/wp-content/uploads/2022/01/Voting-image-6-scaled.jpg"
            style={{ width: "104%", marginLeft: "-4%", height: "200px" }}
          />
        </div>
      </div>

      <nav className="navbar navbar-expand-lg navbar-dark bg-success">
        <div className="container-fluid">
          <a className="navbar-brand" href="#">
            Online Voting System
          </a>
          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarSupportedContent"
            aria-controls="navbarSupportedContent"
            aria-expanded="false"
            aria-label="Toggle navigation"
          >
            <span className="navbar-toggler-icon"></span>
          </button>
          <div className="collapse navbar-collapse" id="navbarSupportedContent">
            <ul className="navbar-nav me-auto mb-2 mb-lg-0">
              <li className="nav-item">
                <Link className="nav-link active" aria-current="page" to="/">
                  Home
                </Link>
              </li>
              <li className="nav-item">
                <Link
                  className="nav-link active"
                  aria-current="page"
                  to="/about"
                >
                  About
                </Link>
              </li>
              <li className="nav-item">
                <Link
                  className="nav-link active"
                  aria-current="page"
                  to="/Login"
                >
                  Login
                </Link>
              </li>
              <li className="nav-item">
                <Link
                  className="nav-link active"
                  aria-current="page"
                  to="/vote"
                >
                  Vote
                </Link>
              </li>
              <li className="nav-item">
                <Link
                  className="nav-link active"
                  aria-current="page"
                  to="/result"
                >
                  Result
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </nav>
      <br />
      <br />
    </div>
  );
}
export default Nav;
