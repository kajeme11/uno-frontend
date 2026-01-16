import React from "react";
import { useState } from "react";
// import { useNavigate } from "react-router-dom";

function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  // const navigate = useNavigate();

  const handleLogin = () => {
    if(!username.trim()){
        setError('Username is required')
    }
  }

  return <div>Login</div>;
}

export default Login;
