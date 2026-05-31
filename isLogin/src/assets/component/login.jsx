import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

function Login() {

  let [username, setUsername] = useState("");
  let [password, setPassword] = useState("");

  let navigate = useNavigate();

  let getLogin = () => {

    if (username === "shaan" && password === "123") {
      navigate("/home");

    } 
  };

  return (
    <div>

      <h2>Login Page</h2>

      Username:
      <input
        onChange={(e) => setUsername(e.target.value)}
        type="text"
      />


      Password:
      <input
        onChange={(e) => setPassword(e.target.value)}
        type="password"
      />

      <button onClick={getLogin}>
        Login
      </button>

    </div>
  );
}

export default Login;