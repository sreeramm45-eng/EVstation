import React, { useState } from "react";
import styles from "./StationChangePassword.module.css";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import StationNavbar from "../../components/StationNavbar/StationNavbar";

const StationChangePassword = () => {

  const nav = useNavigate();
  const sid = sessionStorage.getItem("sId");

  // ✅ Define states properly
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const handleChangePassword = () => {

    if (!currentPassword || !newPassword || !confirmPassword) {
      alert("All fields are required");
      return;
    }

    if (newPassword !== confirmPassword) {
      alert("New passwords do not match");
      return;
    }

    axios
      .put(`http://127.0.0.1:8000/ChangePasswordStation/${sid}/`, {
        current_password: currentPassword,
        new_password: newPassword,
        confirm_password: confirmPassword,
      })
      .then((res) => {
        alert(res.data.message);

        // Clear fields after success
        setCurrentPassword("");
        setNewPassword("");
        setConfirmPassword("");

        nav(-1);
      })
      .catch((err) => {
        alert(err.response?.data?.message || "Error updating password");
      });
  };

  return (
    <>
      <StationNavbar />

      <div className={styles.page}>
        <div className={styles.card}>
          <div className={styles.top}>
            <h2 className={styles.title}>Change Password</h2>
            <button className={styles.backBtn} onClick={() => nav(-1)}>
              ← Back
            </button>
          </div>

          <div className={styles.grid}>
            <div className={styles.field}>
              <label>Current Password</label>
              <input
                type="text"
                placeholder="Enter current password"
                value={currentPassword}
                onChange={(e) => setCurrentPassword(e.target.value)}
              />
            </div>

            <div className={styles.field}>
              <label>New Password</label>
              <input
                type="text"
                placeholder="Enter new password"
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
              />
            </div>

            <div className={styles.field}>
              <label>Confirm Password</label>
              <input
                type="text"
                placeholder="Re-enter new password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
              />
            </div>
          </div>

          <button className={styles.btn} onClick={handleChangePassword}>
            Update Password
          </button>

          <div className={styles.note}>
            Use at least 8 characters.
          </div>
        </div>
      </div>
    </>
  );
};

export default StationChangePassword;
