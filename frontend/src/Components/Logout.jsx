import { useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const Logout = () => {
  const nav = useNavigate();

  useEffect(() => {
    const checkLogout = async () => {
      const res = await axios.put("http://localhost:5000/logout", null, {
        withCredentials: true,
      });
      if (res.data.st === true) {
        nav("/login");
      } else {
        alert("Logout failed");
      }
    };

    checkLogout();
  }, []);

  return <></>; // or <h1>Logging out...</h1>
};

export default Logout;
