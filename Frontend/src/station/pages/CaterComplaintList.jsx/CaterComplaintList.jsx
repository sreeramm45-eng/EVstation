import React, { useEffect, useState } from "react";
import axios from "axios";
import styles from "./CaterComplaintList.module.css";
import CaterNavbar from "../../components/CaterNavbar/CaterNavbar";
import { Link } from "react-router-dom";
const CaterComplaintList = () => {
  const [complaints, setComplaints] = useState([]);
  const [loading, setLoading] = useState(true);

  const caterId = sessionStorage.getItem("cId");

  useEffect(() => {
    axios
      .get(`http://127.0.0.1:8000/CaterComplaintList/${caterId}/`)
      .then((res) => {
        setComplaints(res.data.data);
        setLoading(false);
      })
      .catch((err) => {
        console.log("Error loading complaints:", err);
        setLoading(false);
      });
  }, [caterId]);

  return (
    <div className={styles.page}>
      <CaterNavbar />
      <h1 className={styles.heading}>Complaint List</h1>

      <div className={styles.container}>
        {loading ? (
          <p className={styles.empty}>Loading...</p>
        ) : complaints.length === 0 ? (
          <p className={styles.empty}>No complaints found</p>
        ) : (
          <table>
            <thead>
              <tr>
                <th>#</th>
                <th>User</th>
                <th>Title</th>
                <th>Content</th>
                <th>Status</th>
                <th>Reply</th>
                <th>Date</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              {complaints.map((item, index) => (
                <tr key={item.id}>
                  <td>{index + 1}</td>

                  <td>
                    <div className={styles.profile}>
                      <img
                        src={`http://127.0.0.1:8000${item.user_photo}`}
                        alt="user"
                        className={styles.userImg}
                      />
                      <span>{item.user_name}</span>
                    </div>
                  </td>

                  <td className={styles.bold}>{item.title}</td>

                  <td>{item.content}</td>

                  <td>
                    <span
                      className={
                        item.complaint_status === "Replied"
                          ? styles.statusReplied
                          : styles.statusPending
                      }
                    >
                      {item.complaint_status}
                    </span>
                  </td>

                  <td>{item.complaint_reply || "No reply yet"}</td>

                  <td>{item.complaint_date}</td>
                  <td>
                    {item.complaint_status === "Pending" ? (
                      <Link
                        to={`/cater/reply_complaint/${item.id}`}
                        className={styles.replyBtn}
                      >
                        Reply
                      </Link>
                    ) : (
                      "Replied"
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
};

export default CaterComplaintList;
