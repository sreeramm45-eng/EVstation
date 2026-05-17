import React, { useState } from "react";
import styles from "./UserFeedback.module.css";
import UserNavbar from "../../components/UserNavbar/UserNavbar";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const UserFeedback = () => {

  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");

  const userId = sessionStorage.getItem("uId");

  const navigate = useNavigate();

  const handleSubmit = () => {

    if (title === "") {
      alert("Please enter feedback title");
      return;
    }

    if (content === "") {
      alert("Please enter feedback content");
      return;
    }

    const data = {
      title: title,
      content: content,
      user_id: userId
    };

    axios.post("http://127.0.0.1:8000/add_feedback/", data)
      .then((response) => {
        alert(response.data.message);

        setTitle("");
        setContent("");

        navigate("/user/feedback_list");
      })
      .catch((error) => {
        console.log(error);
        alert("Error submitting feedback");
      });

  };

  return (
    <div className={styles.page}>

      <UserNavbar />

      <div className={styles.card}>

        <div className={styles.profileHeader}>
          <h2>User Feedback</h2>
        </div>

        <div className={styles.detailsGrid}>

          {/* Title */}
          <div className={styles.detailCardFull}>
            <p className={styles.label}>Feedback Title</p>

            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />

          </div>


          {/* Content */}
          <div className={styles.detailCardFull}>

            <p className={styles.label}>Feedback Content</p>

            <textarea
              rows="5"
              value={content}
              onChange={(e) => setContent(e.target.value)}
            ></textarea>

          </div>

        </div>


        <div className={styles.actions}>

          <button
            className={styles.primaryBtn}
            onClick={handleSubmit}
          >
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

export default UserFeedback;