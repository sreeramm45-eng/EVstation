import React from "react";
import { Link } from "react-router-dom";
import styles from "./UserNavbar.module.css";

const UserNavbar = () => {
  const name = sessionStorage.getItem("uName") || "User";

  const handleLogout = () => {
    sessionStorage.clear();
    window.location.href = "/";
  };

  return (
    <nav className={styles.navbar}>
      <div className={styles.container}>
        <Link to="/user/user_home" className={styles.brand}>
          <div className={styles.logo}>⚡</div>

          <div className={styles.brandText}>
            <h3 className={styles.title}>EV User Portal</h3>
            <p className={styles.subtitle}>Welcome, {name}</p>
          </div>
        </Link>

        <div className={styles.links}>
          <Link to="/user/user_home" className={styles.link}>
            Home
          </Link>

          <Link to="/user/user_profile" className={styles.link}>
            Profile
          </Link>

          <Link to="/user/search_stations" className={styles.link}>
            Stations
          </Link>

          <Link to="/user/view-bookings" className={styles.link}>
            My Bookings
          </Link>

          <Link to="/user/post_feedback" className={styles.link}>
            Feedback
          </Link>

          <Link to="/user/feedback_list" className={styles.link}>
            Feedback List
          </Link>


          <button onClick={handleLogout} className={styles.primaryBtn}>
            Logout
          </button>
        </div>
      </div>
    </nav>
  );
};

export default UserNavbar;