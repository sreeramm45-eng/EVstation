import React, { useEffect, useState } from "react";
import axios from "axios";
import styles from "./AllFeedbackList.module.css";
import Navbar from "../../components/Navbar";
import Sidebar from "../../components/Sidebar";

const AllFeedbackList = () => {
  const [feedbacks, setFeedbacks] = useState([]);

  const loadFeedbacks = () => {
    axios
      .get("http://127.0.0.1:8000/AllFeedbackList/")
      .then((res) => {
        setFeedbacks(res.data.data || []);
      })
      .catch((err) => console.log(err));
  };

  useEffect(() => {
    loadFeedbacks();
  }, []);

  return (
    <div className={styles.page}>
      <Navbar />
      <Sidebar />

      <div className={styles.header}>
        <h2 className={styles.title}>All Feedbacks</h2>
        <p className={styles.subtitle}>View all user submitted feedbacks</p>
      </div>

      <div className={styles.card}>
        <div className={styles.tableWrap}>
          <table className={styles.table}>
            <thead>
              <tr>
                <th>SLNO</th>
                <th>User</th>
                <th>Title</th>
                <th>Content</th>
                <th>Date</th>
              </tr>
            </thead>

            <tbody>
              {feedbacks.length === 0 ? (
                <tr>
                  <td colSpan="5" className={styles.empty}>
                    No feedback found
                  </td>
                </tr>
              ) : (
                feedbacks.map((item, index) => (
                  <tr key={item.id}>
                    <td>{index + 1}</td>
                    <td>{item.user__user_name}</td>
                    <td className={styles.titleCell}>{item.title}</td>
                    <td className={styles.contentCell}>{item.content}</td>
                    <td className={styles.dateCell}>
                      {new Date(item.feedback_date).toLocaleString()}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default AllFeedbackList;