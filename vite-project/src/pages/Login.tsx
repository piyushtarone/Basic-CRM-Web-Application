import { useState } from "react";
import { api } from "../services/api";
import "../styles/login.css";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async () => {
  const res = await api.post("/auth/login", { email, password });
  localStorage.setItem("token", res.data.token);
  window.location.href = "/dashboard";
};


  return (
    <div className="login-container">
      <div className="login-card">
        <h2>CRM Login</h2>

        <input
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button onClick={handleLogin}>Login</button>
      </div>
    </div>
  );
};

export default Login;
