import React, { useEffect, useState } from "react";
import styles from "./ComplaintList.module.css";
import UserNavbar from "../../components/UserNavbar/UserNavbar";
import axios from "axios";

const ComplaintList = () => {
  const [complaints, setComplaints] = useState([]);
  const [loading, setLoading] = useState(true);

  const userId = sessionStorage.getItem("uId");

  const loadComplaints = () => {
    axios
      .get(`http://127.0.0.1:8000/ComplaintList/${userId}/`)
      .then((res) => {
        setComplaints(res.data.data);
        setLoading(false);
      })
      .catch((err) => {
        console.log("Error loading complaints", err);
        setLoading(false);
      });
  };

  useEffect(() => {
    loadComplaints();
  }, []);

  return (
    <div className={styles.page}>
      <UserNavbar />

      <div className={styles.card}>
        <div className={styles.profileHeader}>
          <h2>My Complaints</h2>
        </div>

        {loading ? (
          <p className={styles.text}>Loading...</p>
        ) : complaints.length === 0 ? (
          <p className={styles.text}>No complaints found.</p>
        ) : (
          <div className={styles.list}>
            {complaints.map((c) => (
              <div className={styles.item} key={c.id}>

                {/* ✅ USER HEADER */}
                <div className={styles.userRow}>
                  <img
                    className={styles.userImg}
                    src={`http://127.0.0.1:8000/${c.user__user_photo}`}
                    alt="user"
                  />
                  <div>
                    <p className={styles.userName}>{c.user__user_name}</p>
                    <p className={styles.meta}>Date: {c.complaint_date}</p>
                  </div>
                </div>

                {/* ✅ Complaint Title + Status */}
                <div className={styles.rowTop}>
                  <h3 className={styles.title}>{c.title}</h3>
                  <span
                    className={
                      c.complaint_status === "Replied"
                        ? styles.statusReplied
                        : styles.statusPending
                    }
                  >
                    {c.complaint_status}
                  </span>
                </div>

                <p className={styles.content}>
                  <b>Complaint:</b> {c.content}
                </p>

                <p className={styles.reply}>
                  <b>Reply:</b> {c.complaint_reply ? c.complaint_reply : "No reply yet"}
                </p>

              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default ComplaintList;