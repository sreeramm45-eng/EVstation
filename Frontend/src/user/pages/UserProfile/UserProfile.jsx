import React, { useEffect, useState } from "react";
import styles from "./UserProfile.module.css";
import UserNavbar from "../../components/UserNavbar/UserNavbar";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const UserProfile = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const uid = sessionStorage.getItem("uId");
    if (!uid) {
      setLoading(false);
      return;
    }

    axios
      .get(`http://127.0.0.1:8000/UserDetails/${uid}/`)
      .then((response) => {
        setUser(response.data.user_data?.[0] || null);
      })
      .catch((error) => {
        console.error("Error loading data:", error);
      })
      .finally(() => setLoading(false));
  }, []);

  const photo = user?.user_photo
    ? `http://127.0.0.1:8000/${user.user_photo}`
    : "https://cdn-icons-png.flaticon.com/512/3135/3135715.png";

  return (
    <div className={styles.page}>
      <UserNavbar />

      <div className={styles.card}>
        {/* TOP BAR */}
        <div className={styles.top}>
          <div className={styles.titleWrap}>
            <h1 className={styles.title}>My Profile</h1>
            <p className={styles.subtitle}>
              View your account details and manage your profile settings.
            </p>
          </div>

          <button className={styles.backBtn} onClick={() => navigate(-1)}>
            ← Back
          </button>
        </div>

        <div className={styles.divider} />

        {/* LOADING */}
        {loading ? (
          <div className={styles.loadingBox}>
            <div className={styles.loadingDot} />
            <p className={styles.loadingText}>Loading your profile...</p>
          </div>
        ) : !user ? (
          <div className={styles.emptyBox}>
            <p className={styles.emptyTitle}>No profile data found</p>
            <p className={styles.emptySub}>
              Please login again or try refreshing the page.
            </p>
            <div className={styles.actions}>
              <button
                className={styles.primaryBtn}
                onClick={() => navigate("/user/login")}
              >
                Go to Login
              </button>
              <button
                className={styles.secondaryBtn}
                onClick={() => window.location.reload()}
              >
                Refresh
              </button>
            </div>
          </div>
        ) : (
          <>
            {/* PROFILE HEADER */}
            <div className={styles.profileHeader}>
              <div className={styles.photoWrap}>
                <img src={photo} alt="Profile" className={styles.profileImg} />
              </div>

              <div className={styles.profileInfo}>
                <h2 className={styles.name}>{user.user_name}</h2>
                <p className={styles.subText}>User Account</p>

                {/* BADGES (optional but nice) */}
                <div className={styles.badges}>
                  <span className={styles.badge}>
                    <span className={styles.badgeDot}></span> Active Account
                  </span>
                  <span className={styles.badge}>Secure Profile</span>
                </div>
              </div>
            </div>

            {/* DETAILS */}
            <div className={styles.detailsGrid}>
              <div className={styles.detailCard}>
                <p className={styles.label}>Email</p>
                <p className={styles.value}>{user.user_email}</p>
              </div>

              <div className={styles.detailCard}>
                <p className={styles.label}>Phone</p>
                <p className={styles.value}>{user.user_contact}</p>
              </div>

              <div className={styles.detailCard}>
                <p className={styles.label}>Date of Birth</p>
                <p className={styles.value}>{user.user_dob}</p>
              </div>

              <div className={styles.detailCard}>
                <p className={styles.label}>District</p>
                <p className={styles.value}>
                  {user.place__district__district_name}
                </p>
              </div>

              <div className={styles.detailCard}>
                <p className={styles.label}>Place</p>
                <p className={styles.value}>{user.place__place_name}</p>
              </div>

              <div className={styles.detailCard}>
                <p className={styles.label}>Address</p>
                <p className={styles.value}>{user.user_address}</p>
              </div>
            </div>

            {/* ACTIONS */}
            <div className={styles.actions}>
              <button
                className={styles.primaryBtn}
                onClick={() => navigate("/user/edit_profile")}
              >
                Edit Profile
              </button>
              <button
                className={styles.secondaryBtn}
                onClick={() => navigate("/user/change_password")}
              >
                Change Password
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default UserProfile;