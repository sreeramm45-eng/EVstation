import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate, useParams } from "react-router-dom";
import UserNavbar from "../../components/UserNavbar/UserNavbar";
import styles from "./RatingCaters.module.css";

const RatingCaters = () => {
  const { cid, rid } = useParams();
  const navigate = useNavigate();
  const uid = sessionStorage.getItem("uId");

  const [rating, setRating] = useState(0);
  const [cater, setCater] = useState(null);
  const [avgRating, setAvgRating] = useState(0);

  const loadCater = () => {
    axios
      .get(`http://127.0.0.1:8000/CaterDetails/${cid}/`)
      .then((res) => {
        setCater(res.data.data);
      })
      .catch((err) => {
        console.log("Error loading cater", err);
      });
  };

  const loadRating = () => {
    axios
      .get(`http://127.0.0.1:8000/RatingDetails/${cid}/`)
      .then((res) => {
        setAvgRating(res.data.rating);
      })
      .catch((err) => {
        console.log("Error loading rating", err);
      });
  };

  useEffect(() => {
    loadCater();
    loadRating();
  }, []);

  const handleSubmit = () => {
    if (rating === 0) {
      alert("Please select a rating");
      return;
    }

    axios
      .post(`http://127.0.0.1:8000/add_rating/${cid}/${rid}/`, {
        uid: uid,
        rating: rating,
      })
      .then((response) => {
        alert(response.data.message);
        navigate("/user/search_caters");
      })
      .catch((error) => {
        alert(error.response?.data?.message || "Something went wrong");
      });
  };

  return (
    <div className={styles.page}>
      <UserNavbar />

      <div className={styles.hero}>
        <div className={styles.heroCard}>
          <p className={styles.kicker}>Share Your Experience</p>
          <h1 className={styles.title}>
            Rate {cater ? cater.cater_name : "Cater"}
          </h1>
        </div>
      </div>

      <div className={styles.wrapper}>
        <div className={styles.ratingCard}>
          {cater && (
            <div className={styles.caterProfile}>
              <img
                src={`http://127.0.0.1:8000/${cater.cater_photo}`}
                alt="cater"
                className={styles.caterPhoto}
              />

              <div className={styles.caterInfo}>
                <h3 className={styles.caterName}>{cater.cater_name}</h3>
                <p className={styles.caterLabel}>Catering Service</p>
              </div>
            </div>
          )}

          <div className={styles.avgRating}>
            Current Rating ⭐ {avgRating} / 5
          </div>

          <div className={styles.starRow}>
            <span
              className={`${styles.star} ${
                rating >= 1 ? styles.activeStar : ""
              }`}
              onClick={() => setRating(1)}
            >
              ★
            </span>

            <span
              className={`${styles.star} ${
                rating >= 2 ? styles.activeStar : ""
              }`}
              onClick={() => setRating(2)}
            >
              ★
            </span>

            <span
              className={`${styles.star} ${
                rating >= 3 ? styles.activeStar : ""
              }`}
              onClick={() => setRating(3)}
            >
              ★
            </span>

            <span
              className={`${styles.star} ${
                rating >= 4 ? styles.activeStar : ""
              }`}
              onClick={() => setRating(4)}
            >
              ★
            </span>

            <span
              className={`${styles.star} ${
                rating >= 5 ? styles.activeStar : ""
              }`}
              onClick={() => setRating(5)}
            >
              ★
            </span>
          </div>

          <p className={styles.ratingText}>
            {rating === 0 && "Select your rating"}
            {rating === 1 && "Poor"}
            {rating === 2 && "Fair"}
            {rating === 3 && "Good"}
            {rating === 4 && "Very Good"}
            {rating === 5 && "Excellent"}
          </p>

          <div className={styles.selectedBox}>Selected Rating: {rating}/5</div>

          <p className={styles.ratingHint}>
            Tap on a star to select your rating
          </p>

          <div className={styles.buttonWrap}>
            <button className={styles.submitBtn} onClick={handleSubmit}>
              Submit Rating
            </button>

            <button
              className={styles.cancelBtn}
              onClick={() => navigate("/user/search_caters")}
            >
              Cancel
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RatingCaters;