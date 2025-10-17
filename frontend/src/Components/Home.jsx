import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function Home() {
  const [party, setParty] = useState();
  const [voterName, setVoterName] = useState();
  const [voterEmail, setVoterEmail] = useState();
  const [msg, setMsg] = useState(""); // Holds the alert message
  const [showAlert, setShowAlert] = useState(false); // Controls visibility
  const nav = useNavigate();

  // Add Party
  const addParty = async () => {
    const data = {
      party: party,
    };

    const res = await axios.put("http://localhost:5000/addParty", data);
    if (res.data.st === true) {
      setMsg("✅ Party added successfully!");
      setShowAlert(true);
      // Optional: clear input
      setParty("");
      // Optional: auto-hide after 3 sec
      setTimeout(() => setShowAlert(false), 3000);
    } else {
      setMsg("❌ Failed to add party.");
      setShowAlert(true);
    }
  };

  // Remove Party

  const removeParty = async () => {
    const data = {
      party: party,
    };

    const res = await axios.put("http://localhost:5000/removeParty", data);
    if (res.data.st === true) {
      setMsg("✅ Party removed successfully!");
      setShowAlert(true);
      // Optional: clear input
      setParty("");
      // Optional: auto-hide after 3 sec
      setTimeout(() => setShowAlert(false), 3000);
    } else {
      setMsg("❌ Failed to remove party.");
      setShowAlert(true);
    }
  };

  // Add Voter
  const addVoter = async () => {
    const data = {
      voterName: voterName,
      voterEmail: voterEmail,
    };

    const res = await axios.put("http://localhost:5000/addVoter", data);
    if (res.data.st === true) {
      setMsg(
        "✅ Voter added successfully! and the password is " + res.data.password
      );
      setShowAlert(true);
      // Optional: clear input
      setVoterName("");
      setVoterEmail(""); // Optional: auto-hide after 3 sec
      setTimeout(() => setShowAlert(false), 3000);
    } else {
      setMsg("❌ Failed to add voter.");
      setShowAlert(true);
    }
  };

  // Remove Voter

  const remvoeVoter = async () => {
    const data = {
      voterName: voterName,
      voterEmail: voterEmail,
    };

    const res = await axios.put("http://localhost:5000/removeVoter", data);
    if (res.data.st === true) {
      setMsg("✅ Voter delete successfully!");
      setShowAlert(true);

      // Optional: auto-hide after 3 sec
      setTimeout(() => setShowAlert(false), 3000);
    } else {
      setMsg("❌ Failed to delete voter.");
      setShowAlert(true);
    }
  };

  return (
    <div className="container mt-1">
      <h1 className="text-center mb-5">Welcome to Home Page</h1>

      {/* alert message */}

      {showAlert && (
        <div
          className="alert alert-success alert-dismissible fade show"
          role="alert"
        >
          {msg}
          <button
            type="button"
            className="btn-close"
            onClick={() => setShowAlert(false)}
          ></button>
        </div>
      )}

      <div className="row g-4 ">
        {/* Add/Remove Party */}
        <div className="col-md-4">
          <div className="card shadow">
            <div className="card-body bg-light text-dark">
              <h5 className="card-title">Add Party | Remove Party</h5>
              <hr />
              <label htmlFor="pname" className="form-label">
                Enter Party Name:
              </label>
              <input
                type="text"
                id="pname"
                name="pname"
                className="form-control mb-3"
                value={party || ""}
                onChange={(e) => setParty(e.target.value)}
              />

              <div className="d-flex justify-content-between">
                <button
                  type="button"
                  className="btn btn-primary w-50 me-2"
                  onClick={() => addParty()}
                >
                  Add Party
                </button>
                <button
                  type="button"
                  className="btn btn-warning w-50 ms-2"
                  onClick={() => removeParty()}
                >
                  Remove Party
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className="col-md-3"></div>

        {/* Add/Remove Voter */}
        <div className="col-md-4">
          <div className="card shadow">
            <div className="card-body bg-light text-dark">
              <h5 className="card-title">Add Voter | Remove Voter</h5>
              <hr />
              <label htmlFor="vname" className="form-label">
                Enter Voter Name:
              </label>
              <input
                type="text"
                id="vname"
                name="vname"
                className="form-control mb-3"
                value={voterName || ""}
                onChange={(e) => setVoterName(e.target.value)}
              />

              <label htmlFor="email" className="form-label">
                Enter Voter Email:
              </label>
              <input
                type="text"
                id="email"
                name="email"
                className="form-control mb-3"
                value={voterEmail || ""}
                onChange={(e) => setVoterEmail(e.target.value)}
              />

              <div className="d-flex justify-content-between">
                <button
                  type="button"
                  className="btn btn-primary w-50 me-2"
                  onClick={() => addVoter()}
                >
                  Add Voter
                </button>
                <button
                  type="button"
                  className="btn btn-warning w-50 ms-2"
                  onClick={() => remvoeVoter()}
                >
                  Remove Voter
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
export default Home;
