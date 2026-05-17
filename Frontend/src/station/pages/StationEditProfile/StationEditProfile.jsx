import React, { useEffect, useState } from "react";
import axios from "axios";
import styles from "./StationEditProfile.module.css";
import { useNavigate } from "react-router-dom";
import StationNavbar from "../../components/StationNavbar/StationNavbar";

const StationEditProfile = () => {
  const sid = sessionStorage.getItem("sId");
  const nav = useNavigate();

  // ✅ Individual states
  const [stationName, setStationName] = useState("");
  const [stationEmail, setStationEmail] = useState("");
  const [stationContact, setStationContact] = useState("");
  const [stationAddress, setStationAddress] = useState("");

  const [loading, setLoading] = useState(true);

  // ✅ Fetch existing data
  useEffect(() => {
    if (!sid) {
      setLoading(false);
      return;
    }

    axios
      .get(`http://127.0.0.1:8000/StationDetails/${sid}/`)
      .then((res) => {
        const s = res.data.station_data[0];

        setStationName(s.station_name || "");
        setStationEmail(s.station_email || "");
        setStationContact(s.station_contact || "");
        setStationAddress(s.station_address || "");
  
        setLoading(false);
      })
      .catch((err) => {
        console.log("Fetch error:", err);
        setLoading(false);
      });
  }, [sid]);

  // ✅ Update Function
  const handleUpdate = () => {
    const data = {
      station_name: stationName,
      station_email: stationEmail,
      station_contact: stationContact,
      station_address: stationAddress,
    };

    axios
      .put(`http://127.0.0.1:8000/EditStation/${sid}/`, data)
      .then((res) => {
        alert(res.data.message);

        sessionStorage.setItem("sName", stationName);

        nav("/station/station_edit_Profile");
      })
      .catch((err) => {
        console.log("Update error:", err);
        alert("Update failed");
      });
  };

  if (loading) return <div className={styles.loading}>Loading...</div>;

  return (
    <>
      <StationNavbar />

      <div className={styles.page}>
        <div className={styles.card}>
          <div className={styles.top}>
            <h2 className={styles.title}>Edit Profile</h2>
            <button
              className={styles.backBtn}
              onClick={() => nav("/station/station_profile")}
            >
              ← Back
            </button>
          </div>

          <div className={styles.grid}>
            <div className={styles.field}>
              <label>Name</label>
              <input
                value={stationName}
                onChange={(e) => setStationName(e.target.value)}
              />
            </div>

            <div className={styles.field}>
              <label>Email</label>
              <input
                value={stationEmail}
                onChange={(e) => setStationEmail(e.target.value)}
              />
            </div>

            <div className={styles.field}>
              <label>Phone</label>
              <input
                value={stationContact}
                onChange={(e) => setStationContact(e.target.value)}
              />
            </div>

            <div className={styles.fieldFull}>
              <label>Address</label>
              <textarea
                value={stationAddress}
                onChange={(e) => setStationAddress(e.target.value)}
              />
            </div>
          </div>

          <button className={styles.btn} onClick={handleUpdate}>
            Save Changes
          </button>
        </div>
      </div>
    </>
  );
};

export default StationEditProfile;