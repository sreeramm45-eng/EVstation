import React, { useEffect, useState } from "react";
import axios from "axios";
import { useParams, useNavigate } from "react-router-dom";
import styles from "./ReplyComplaint.module.css";
import StationNavbar from "../../components/StationNavbar/StationNavbar";

const ReplyComplaint = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [complaint, setComplaint] = useState({});
  const [reply, setReply] = useState("");

  // Load complaint details
  useEffect(() => {
    axios
      .get(`http://127.0.0.1:8000/StationComplaintDetails/${id}/`)
      .then((res) => {
        setComplaint(res.data.data);
      })
      .catch((err) => {
        console.log("Error loading complaint", err);
      });
  }, [id]);

  // Submit reply
  const handleSubmit = () => {
    if (reply.trim() === "") {
      alert("Please enter a reply");
      return;
    }

    axios
      .put(`http://127.0.0.1:8000/StationReplyComplaint/${id}/`, {
        reply: reply,
      })
      .then(() => {
        alert("Reply submitted successfully");
        navigate("/station/complaint_list");
      })
      .catch((err) => {
        console.log("Reply error", err);
      });
  };

  return (
    <div className={styles.page}>
      <StationNavbar />

      <div className={styles.card}>
        <h2 className={styles.title}>Reply Complaint</h2>

        <div className={styles.info}>
          <span className={styles.label}>Title:</span> {complaint.title}
        </div>

        <div className={styles.info}>
          <span className={styles.label}>Content:</span> {complaint.content}
        </div>

        <textarea
          className={styles.textarea}
          rows="5"
          placeholder="Enter your reply here..."
          value={reply}
          onChange={(e) => setReply(e.target.value)}
        ></textarea>

        <button className={styles.submitBtn} onClick={handleSubmit}>
          Submit Reply
        </button>
      </div>
    </div>
  );
};

export default ReplyComplaint;