import React, { useEffect, useState } from "react";
import styles from "./UserHomePage.module.css";
import UserNavbar from "../../components/UserNavbar/UserNavbar";
import { useNavigate } from "react-router-dom";
import axios from "axios";

const UserHomePage = () => {
  const name = sessionStorage.getItem("uName") || "User";
  const nav = useNavigate();

  const [bookingCount, setBookingCount] = useState(0);
  const [stationCount, setStationCount] = useState(0);
  const [chargerCount, setChargerCount] = useState(0);
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);
      const uid = sessionStorage.getItem("uId");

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

  useEffect(() => {
    axios
      .post("http://127.0.0.1:8000/get_booking_count/", { uid })
      .then((response) => {
        setBookingCount(response.data.booking_count || 0);
      })
      .catch((err) => console.log(err));

    axios
      .post("http://127.0.0.1:8000/get_station_count/", { uid })
      .then((response) => {
        setStationCount(response.data.station_count || 0);
      })

      axios
      .post("http://127.0.0.1:8000/get_chargers_count/", { uid })
      .then((response) => {
        setChargerCount(response.data.chargers_count || 0);
      })
      .catch((err) => console.log(err));
  }, []);

  return (
    <>
      <UserNavbar />

      <div className={styles.page}>
        {/* HERO */}
        <div className={styles.hero}>
          <div className={styles.heroCard}>
            <div className={styles.heroLeft}>
              <p className={styles.kicker}>EV Charge Connect</p>
              <h1 className={styles.title}>Hi {name} ⚡</h1>
              <p className={styles.subtitle}>
                Find nearby charging stations, book charging slots, monitor your
                charging sessions, and manage your EV journey with ease.
              </p>

              <div className={styles.heroBtns}>
                <button
                  className={styles.primaryBtn}
                  onClick={() => nav("/user/search_stations")}
                >
                  Find Stations
                </button>

                <button
                  className={styles.secondaryBtn}
                  onClick={() => nav("/user/view-bookings")}
                >
                  My Bookings
                </button>
              </div>

              <div className={styles.trustRow}>
                <span>⚡ Fast Charging</span>
                <span>📍 Nearby Stations</span>
                <span>🔒 Secure Booking</span>
              </div>
            </div>

            <div className={styles.heroRight}>
                 <img src={photo} alt="Profile" width="200" height="200" />
              {/* <img
                className={styles.heroImg}
                src="https://cdn-icons-png.flaticon.com/512/2482/2482890.png"
                alt="EV Charging"
              /> */}
            </div>
          </div>
        </div>

        {/* QUICK STATS */}
        <div className={styles.dashboardSection}>
          <div className={styles.statsGrid}>
            <div className={styles.statCard}>
              <h3>{bookingCount}</h3>
              <p>Total Bookings</p>
            </div>

            <div className={styles.statCard}>
              <h3>{stationCount}</h3>
              <p>Available Stations</p>
            </div>

            <div className={styles.statCard}>
              <h3>{chargerCount}</h3>
              <p>Available Chargers</p>
            </div>

            <div className={styles.statCard}>
              <h3>Eco Drive</h3>
              <p>Support clean energy travel with smarter EV charging.</p>
            </div>
          </div>
        </div>

        {/* QUICK ACTIONS */}
        <div className={styles.insightSection}>
          <h2 className={styles.sectionTitle}>Quick Actions</h2>

          <div className={styles.insightGrid}>
            <div
              className={styles.insightCard}
              onClick={() => nav("/user/viewstations")}
            >
              <div className={styles.cardIcon}>🔌</div>
              <h4>Browse Stations</h4>
              <p>Explore charging stations and check available charging slots.</p>
            </div>

            <div
              className={styles.insightCard}
              onClick={() => nav("/user/mybookings")}
            >
              <div className={styles.cardIcon}>📅</div>
              <h4>My Bookings</h4>
              <p>Track your charging bookings and current booking status.</p>
            </div>

            <div
              className={styles.insightCard}
              onClick={() => nav("/user/profile")}
            >
              <div className={styles.cardIcon}>🚗</div>
              <h4>My EV Profile</h4>
              <p>Manage your vehicle details and charging preferences.</p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default UserHomePage;