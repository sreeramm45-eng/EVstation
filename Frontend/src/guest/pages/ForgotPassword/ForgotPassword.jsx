import React, { useState } from "react";
import axios from "axios";
import styles from "./ForgotPassword.module.css";

const ForgotPassword = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [verified, setVerified] = useState(false);
  const [message, setMessage] = useState("");

  // Step 1: Verify if the email exists
  const handleVerify = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post("http://localhost:8000/forgot_password/", { email });
      setMessage(res.data.message);
      setVerified(true); // allow user to enter new password
    } catch (err) {
      setMessage(err.response?.data?.message || "Something went wrong");
    }
  };

  // Step 2: Reset the password
  const handleReset = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post("http://localhost:8000/forgot_password/", { email, password });
      setMessage(res.data.message);
      setVerified(false); // reset form
      setEmail("");
      setPassword("");
    } catch (err) {
      setMessage(err.response?.data?.message || "Something went wrong");
    }
  };

   return (
    <div className={styles.page}>
      <div className={styles.card}>
        <h2 className={styles.title}>Forgot Password</h2>

        {!verified ? (
          <form onSubmit={handleVerify}>
            <div className={styles.field}>
              <input
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>
            <button type="submit" className={styles.button}>Verify Email</button>
          </form>
        ) : (
          <form onSubmit={handleReset}>
            <div className={styles.field}>
              <input
                type="password"
                placeholder="Enter new password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>
            <button type="submit" className={styles.button}>Reset Password</button>
          </form>
        )}

        {message && <p className={styles.message}>{message}</p>}
      </div>
    </div>
  );
};

export default ForgotPassword;