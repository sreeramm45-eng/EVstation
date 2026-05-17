import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import styles from "./StationMyProfile.module.css";
import axios from "axios";
import StationNavbar from "../../components/StationNavbar/StationNavbar";

const StationMyProfile = () => {
  const navigate = useNavigate();
  const [station, setStation] = useState(null);

  useEffect(() => {
    const sid = sessionStorage.getItem("sId");

    if (!sid) return;

    axios
      .get(`http://127.0.0.1:8000/StationDetails/${sid}/`)
      .then((response) => {
        setStation(response.data.station_data[0]);
      })
      .catch((error) => {
        console.error("Error loading data:", error);
      });
  }, []);

  if (!station) return <div>Loading...</div>;

  const photo = station?.cater_photo
    ? `http://127.0.0.1:8000/${station.station_photo}`
    : "https://cdn-icons-png.flaticon.com/512/3135/3135715.png";

  return (
    <div className={styles.page}>
      <StationNavbar />

      <div className={styles.card}>
        {/* HEADER */}
        <div className={styles.header}>
          <img src={photo} alt="Profile" className={styles.avatar} />

          <div className={styles.headerInfo}>
            <h2>{station.station_name}</h2>

            <span
              className={
                station.station_status === "Approved"
                  ? styles.badgeApproved
                  : styles.badgePending
              }
            >
              {station.station_status}
            </span>
          </div>
        </div>

        {/* DETAILS GRID */}
        <div className={styles.grid}>
          <div className={styles.detailCard}>
            <p className={styles.label}>Email</p>
            <p>{station.station_email}</p>
          </div>

          <div className={styles.detailCard}>
            <p className={styles.label}>Phone</p>
            <p>{station.station_contact}</p>
          </div>


          <div className={styles.detailCard}>
            <p className={styles.label}>District</p>
            <p>{station.place__district__district_name}</p>
          </div>

          <div className={styles.detailCard}>
            <p className={styles.label}>Place</p>
            <p>{station.place__place_name}</p>
          </div>

          <div className={styles.detailCard}>
            <p className={styles.label}>Joined On</p>
            <p>{station.station_doj}</p>
          </div>


          <div className={styles.detailCardFull}>
            <p className={styles.label}>Address</p>
            <p>{station.station_address}</p>
          </div>
        </div>

        {/* ACTIONS */}
        <div className={styles.actions}>
          <button
            className={styles.editBtn}
            onClick={() => navigate("/station/station_edit_Profile")}
          >
            Edit Profile
          </button>

          <button
            className={styles.secondaryBtn}
            onClick={() => navigate("/station/station_change_password")}
          >
            Change Password
          </button>
        </div>
      </div>
    </div>
  );
};

export default StationMyProfile;
