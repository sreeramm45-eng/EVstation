import React, { useEffect, useState } from "react";
import axios from "axios";
import styles from "./BystanderViewFeedback.module.css";
import BystanderNavbar from "../../components/BystanderNavbar/BystanderNavbar";

const BystanderViewFeedback = () => {
  const [feedback, setFeedback] = useState([]);
  const bid = sessionStorage.getItem("bId");

  useEffect(() => {
    axios
      .get("http://127.0.0.1:8000/view_bystander_feedback/" + bid + "/")
      .then((response) => {
        console.log(response.data.feedbackData);
        
        setFeedback(response.data.feedbackData);
      })
      .catch((err) => console.log(err));
  }, []);

  return (
    <div className={styles.page}>
        <BystanderNavbar />
      <h3>View Feedback</h3>

      <div className={styles.listContainer}>
        <table>
          <thead>
            <tr>
              <th>SLNO</th>
              <th>User Name</th>
              <th>User Photo</th>
              <th>Title</th>
              <th>Content</th>
              <th>Date</th>
              <th>Bystander Name</th>
              <th>Bystander Photo</th>
              <th>Rating</th>
            </tr>
          </thead>

          <tbody>
            {feedback.map((fb, index) => (
              <tr key={index}>
                <td>{index + 1}</td>
                <td>{fb.user_name}</td>

                <td>
                  <img
                    src={"http://127.0.0.1:8000/" + fb.user_photo}
                    className={styles.userImg}
                    alt="User"
                  />
                </td>

                <td>{fb.title}</td>
                <td>{fb.content}</td>
                <td>{fb.feedback_date}</td>

                <td>{fb.bystander_name}</td>

                <td>
                  <img
                    src={"http://127.0.0.1:8000/" + fb.bystander_photo}
                    className={styles.userImg}
                    alt="Bystander"
                  />
                </td>

                <td>⭐ {fb.rating}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default BystanderViewFeedback;