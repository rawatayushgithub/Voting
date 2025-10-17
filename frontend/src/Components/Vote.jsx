import { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function Vote() {
  const [parties, setParties] = useState([]);
  const [msg, setMsg] = useState("");
  const [showAlert, setShowAlert] = useState(false);
  const [name, setName] = useState("");
  const [selectedParty, setSelectedParty] = useState("");
  const nav = useNavigate();

  const getVote = async () => {
    const res = await axios.get("http://localhost:5000/vote", {
      withCredentials: true,
    });
    if (res.data.st === false) {
      nav("/login");
    } else {
      setParties(res.data.parties);
      setName(res.data.name);
    }
  };

  useEffect(() => {
    getVote();
  }, []);

  const handleVote = async () => {
    if (!selectedParty) {
      setMsg("Please select a party to vote.");
      setShowAlert(true);
      return;
    } else {
      const res = await axios.post(
        "http://localhost:5000/castVote",
        { party: selectedParty },
        { withCredentials: true }
      );
      setMsg(res.data.msg);
      setShowAlert(true);
    }
    // catch (err) {
    //   setMsg("Error casting vote");
    //   setShowAlert(true);
    // }
  };

  return (
    <div className="container mt-3">
      <center>
        <h1>Welcome to Voting Page</h1>
      </center>

      {showAlert && (
        <div
          className="alert alert-info alert-dismissible fade show"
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

      <center>
        <div className="login">
          <h1>Welcome the user &emsp;{name}</h1>

          <a href="/logout" className="logout">
            Logout
          </a>
        </div>
        <h3>Select your party to vote:</h3>
        <div className="row mt-3">
          <ul>
            {parties.map((party) => (
              <ul>
                <label>
                  <input
                    type="radio"
                    name="party"
                    value={party.partyName}
                    onChange={(e) => setSelectedParty(e.target.value)}
                  />
                  {party.partyName}
                </label>
              </ul>
            ))}
            <input
              type="submit"
              name="submit"
              value={"Vote"}
              className="vote"
              onClick={handleVote}
            />
          </ul>
        </div>
      </center>
    </div>
  );
}

export default Vote;
