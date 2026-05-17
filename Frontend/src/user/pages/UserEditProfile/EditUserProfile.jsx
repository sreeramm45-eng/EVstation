import React, { useEffect, useState } from "react";
import axios from "axios";
import styles from "./EditUserProfile.module.css";
import UserNavbar from "../../components/UserNavbar/UserNavbar";
import { useNavigate } from "react-router-dom";

const EditUserProfile = () => {
  const uid = sessionStorage.getItem("uId");
  const nav = useNavigate();

  // ✅ Individual states
  const [userName, setUserName] = useState("");
  const [userEmail, setUserEmail] = useState("");
  const [userContact, setUserContact] = useState("");
  const [userAddress, setUserAddress] = useState("");
  const [userDob, setUserDob] = useState("");

  const [loading, setLoading] = useState(true);

  // ✅ Fetch existing data using UserDetails API
  useEffect(() => {
    if (!uid) {
      setLoading(false);
      return;
    }

    axios
      .get(`http://127.0.0.1:8000/UserDetails/${uid}/`)
      .then((res) => {
        const u = res.data.user_data[0];

        setUserName(u.user_name || "");
        setUserEmail(u.user_email || "");
        setUserContact(u.user_contact || "");
        setUserAddress(u.user_address || "");
        setUserDob(u.user_dob || "");

        setLoading(false);
      })
      .catch((err) => {
        console.log("Fetch error:", err);
        setLoading(false);
      });
  }, [uid]);

  const handleUpdate = () => {
    const data = {
      user_name: userName,
      user_email: userEmail,
      user_contact: userContact,
      user_address: userAddress,
      user_dob: userDob,
    };

    axios
      .put(`http://127.0.0.1:8000/EditUser/${uid}/`, data)
      .then((res) => {
        alert(res.data.message);

        // update stored name for navbar
        sessionStorage.setItem("uName", userName);

        nav("/user/user_profile");
      })
      .catch((err) => {
        console.log("Update error:", err);
        alert("Update failed");
      });
  };

  if (loading) return <div className={styles.loading}>Loading...</div>;

  return (
    <>
      <UserNavbar />

      <div className={styles.page}>
        <div className={styles.card}>
          {/* TOP */}
          <div className={styles.top}>
            <div className={styles.titleWrap}>
              <h2 className={styles.title}>Edit Profile</h2>
              <p className={styles.subtitle}>
                Update your details below. Make sure the information is correct.
              </p>
            </div>

            <button
              className={styles.backBtn}
              onClick={() => nav("/user/user_profile")}
            >
              ← Back
            </button>
          </div>

          <div className={styles.divider}></div>

          {/* FORM */}
          <div className={styles.grid}>
            <div className={styles.field}>
              <label>Name</label>
              <input
                value={userName}
                onChange={(e) => setUserName(e.target.value)}
                placeholder="Enter your name"
              />
            </div>

            <div className={styles.field}>
              <label>Email</label>
              <input
                value={userEmail}
                onChange={(e) => setUserEmail(e.target.value)}
                placeholder="Enter your email"
              />
            </div>

            <div className={styles.field}>
              <label>Phone</label>
              <input
                value={userContact}
                onChange={(e) => setUserContact(e.target.value)}
                placeholder="Enter phone number"
              />
            </div>

            <div className={styles.field}>
              <label>Date of Birth</label>
              <input
                type="date"
                value={userDob}
                onChange={(e) => setUserDob(e.target.value)}
              />
            </div>

            <div className={styles.fieldFull}>
              <label>Address</label>
              <textarea
                value={userAddress}
                onChange={(e) => setUserAddress(e.target.value)}
                placeholder="Enter your address"
              />
            </div>
          </div>

          {/* ACTIONS (same logic, just layout) */}
          <div className={styles.actions}>
            <button
              className={styles.secondaryBtn}
              onClick={() => nav("/user/user_profile")}
            >
              Cancel
            </button>

            <button className={styles.primaryBtn} onClick={handleUpdate}>
              Save Changes
            </button>
          </div>

          {/* Note (UI only) */}
          <div className={styles.note}>
            <span className={styles.dot}></span>
            Your profile helps us personalize your experience.
          </div>
        </div>
      </div>
    </>
  );
};

export default EditUserProfile;