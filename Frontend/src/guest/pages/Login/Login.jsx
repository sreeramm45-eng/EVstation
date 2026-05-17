import React, { useState } from "react";
import style from "./Login.module.css";
import { useNavigate } from "react-router-dom";
import axios from "axios";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = () => {
    const data = {
      email,
      password,
    };
    axios
      .post("http://127.0.0.1:8000/Login/", data)
      .then((res) => {
        const { role, id, name, message } = res.data;
        alert(message);

        if (role == "user") {
           sessionStorage.setItem("uId", id),
           sessionStorage.setItem("uName", name);
           navigate("/user/user_home");
        }
        else if(role == "station"){
            sessionStorage.setItem("sId", id),
            sessionStorage.setItem("sName", name);
            navigate("/station/station_home");
        }
        else if(role == "admin"){
            sessionStorage.setItem("aId", id),
            sessionStorage.setItem("aName", name);
            navigate("/admin/admin_home");
        }
      })
      .catch((err) => console.log("Registration error", err));
  };
  return (
    <div className={style.page}>
      <div className={style.card}>
        <h2 className={style.title}>Login</h2>

        <div className={style.field}>
          <label>Email</label>
          <input
            type="email"
            placeholder="Enter email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>

        <div className={style.field}>
          <label>Password</label>
          <input
            type="password"
            placeholder="Enter password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>

        <button className={style.button} onClick={handleLogin}>Login</button>
        

       <p className={style.footer}>
          <a href="/guest/forgot_password">Forgot Password?</a>
        </p>
      </div>
    </div>
  );
};

export default Login;
