import React, { useState } from "react";
import styles from "./PostComplaint.module.css";
import UserNavbar from "../../components/UserNavbar/UserNavbar";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { useParams } from "react-router-dom";
const PostComplaint = () => {

  const { cid } = useParams();
  // State
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");

  // Get user id from session
  const userId = sessionStorage.getItem("uId");

  const navigate = useNavigate();

  // Submit function
  const handleSubmit = () => {

    // Simple validation
    if (title === "") {
      alert("Please enter complaint title");
      return;
    }

    if (content === "") {
      alert("Please enter complaint content");
      return;
    }

    // Data to send
    const data = {
      title: title,
      content: content,
      user_id: userId,
      cater_id: cid
    };

    // API call
    axios.post("http://127.0.0.1:8000/PostComplaint/", data)
      .then((response) => {
        alert(response.data.message);
        // Clear inputs
        setTitle("");
        setContent("");

        // Redirect
        navigate("/user/complaint_list");
      })
      .catch((error) => {
        alert("Error submitting complaint");
        console.log(error);
      });
  };

  return (
    <div className={styles.page}>
      <UserNavbar />

      <div className={styles.card}>
        <div className={styles.profileHeader}>
          <h2>Post Complaint</h2>
        </div>

        <div className={styles.detailsGrid}>

          {/* Title */}
          <div className={styles.detailCardFull}>
            <p className={styles.label}>Complaint Title</p>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />
          </div>

          {/* Content */}
          <div className={styles.detailCardFull}>
            <p className={styles.label}>Complaint Content</p>
            <textarea
              rows="5"
              value={content}
              onChange={(e) => setContent(e.target.value)}
            ></textarea>
          </div>

        </div>

        <div className={styles.actions}>
          <button className={styles.primaryBtn} onClick={handleSubmit}>
            Submit
          </button>

          <button
            className={styles.secondaryBtn}
            onClick={() => navigate(-1)}
          >
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
};

export default PostComplaint;