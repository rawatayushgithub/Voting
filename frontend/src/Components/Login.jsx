import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function Login() {
  const [email, setEmail] = useState();
  const [pin, setPin] = useState();

  const nav = useNavigate();
  const checkVoter = async () => {
    const data = {
      email: email,
      pin: pin,
    };

    const res = await axios.put("http://localhost:5000/login", data, {
       withCredentials: true
    });

    if (res.data.st === true) nav("/vote");
    else alert("Invalid user Or Pin");
  };
  return (
    <>
      <center>
        <h1>Welcome to Login Page</h1>
      </center>
      <div className="row">
        <div className="col-md-3"></div>
        <div className="col-md-5">
          Enter the Email of the Voter
          <input
            type="text"
            className="form-control"
            onInput={(e) => setEmail(e.target.value)}
          />
          Enter the Pin
          <input
            type="text"
            className="form-control"
            onInput={(e) => setPin(e.target.value)}
          />
          <br />
          <input
            type="button"
            className="btn btn-success"
            value={"Vote"}
            onClick={() => checkVoter()}
          />
        </div>
      </div>
    </>
  );
}
export default Login;
