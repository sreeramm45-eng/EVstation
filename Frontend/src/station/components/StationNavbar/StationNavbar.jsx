import React from "react";
import { Link } from "react-router-dom";
import styles from "./StationNavbar.module.css";

const StationNavbar = () => {
  const name = sessionStorage.getItem("sName");
  const handleLogout = () => {
    sessionStorage.clear();
    window.location.href = "/";
  };
  return (
    <nav className={styles.navbar}>
      <div className={styles.container}>
        <div className={styles.logoSection}>
          <Link to="/station/station_home" className={styles.Link}>
            <div className={styles.logoCircle}>B</div>
          </Link>
          <h2 className={styles.logoText}>{name}</h2>
        </div>

        <div className={styles.navLinks}>
          <Link to="/station/station_home" className={styles.homeBtn}>
            Home
          </Link>
          <Link to="/station/station_profile" className={styles.homeBtn}>
            My Profile
          </Link>
          <Link to="/station/add_charger" className={styles.homeBtn}>
            Add Charger
          </Link>
          <Link to="/station/approved_charger_list" className={styles.homeBtn}>
            Approved Charger List
          </Link>
          <Link
            to="/station/booking_list"
            className={styles.homeBtn}
          >
            View Booking
          </Link>
          {/* <Link
            to="/station/post_complaint"
            className={styles.homeBtn}
          >
            Post Complaint
          </Link>
          <Link
            to="/station/complaint_list"
            className={styles.homeBtn}
          >
            View Complaint
          </Link> */}



          <button onClick={handleLogout} className={styles.homeBtn}>
            Logout
          </button>
        </div>
      </div>
    </nav>
  );
};

export default StationNavbar;
