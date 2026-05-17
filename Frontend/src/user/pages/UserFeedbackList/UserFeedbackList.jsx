import React, { useEffect, useState } from "react";
import axios from "axios";
import styles from "./UserFeedbackList.module.css";
import UserNavbar from "../../components/UserNavbar/UserNavbar";

const UserFeedbackList = () => {
  const [feedbacks, setFeedbacks] = useState([]);
  const uid = sessionStorage.getItem("uId");

  const loadFeedbacks = () => {
    axios
      .get(`http://127.0.0.1:8000/feedbackList/${uid}/`)
      .then((res) => {
        setFeedbacks(res.data.data || []);
      })
      .catch((err) => {
        console.log("Error loading feedback:", err);
      });
  };

  useEffect(() => {
    loadFeedbacks();
  }, []);

  return (
    <div className={styles.page}>
      <UserNavbar />

      <div className={styles.bgBlurOne}></div>
      <div className={styles.bgBlurTwo}></div>

      <div className={styles.container}>
        <div className={styles.headerBox}>
          <p className={styles.subtitle}>Feedback Dashboard</p>
          <h2 className={styles.title}>My Feedback</h2>
          <p className={styles.description}>
            Here you can view all the feedback you have submitted.
          </p>
        </div>

        {feedbacks.length === 0 ? (
          <div className={styles.emptyCard}>
            <h3>No feedback submitted</h3>
            <p>Your submitted feedback will appear here.</p>
          </div>
        ) : (
          <div className={styles.grid}>
            {feedbacks.map((item, index) => (
              <div className={styles.card} key={item.id}>
                <div className={styles.cardTop}>
                  <div>
                    <p className={styles.userName}>{item.user__user_name}</p>
                    <h3 className={styles.cardTitle}>{item.title}</h3>
                  </div>

                  <div className={styles.badge}>#{index + 1}</div>
                </div>

                <p className={styles.content}>{item.content}</p>

                <div className={styles.cardFooter}>
                  <span className={styles.dateLabel}>Submitted on</span>
                  <span className={styles.date}>
                    {new Date(item.feedback_date).toLocaleString()}
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default UserFeedbackList;