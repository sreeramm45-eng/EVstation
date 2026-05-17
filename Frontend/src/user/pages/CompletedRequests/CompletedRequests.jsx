import React, { useEffect, useState } from "react";
import axios from "axios";
import UserNavbar from "../../components/UserNavbar/UserNavbar";
import CatersCard from "../../components/ChargersCard/ChargersCard";
import styles from "./CompletedRequests.module.css";

const CompletedRequests = () => {
  const [requests, setRequests] = useState([]);
  const uid = sessionStorage.getItem("uId");

  const loadCompletedRequests = () => {
    axios
      .get(`http://127.0.0.1:8000/CompletedRequests/${uid}/`)
      .then((response) => {
        setRequests(response.data.data);
      })
      .catch((error) => {
        console.log("Error loading completed requests", error);
      });
  };

  useEffect(() => {
    loadCompletedRequests();
  }, []);

  return (
    <div className={styles.page}>
      <UserNavbar />
      <h1 className={styles.title}>Completed Requests</h1>

      <div className={styles.cardGrid}>
        {requests.length === 0 ? (
          <p>No completed requests found</p>
        ) : (
          requests.map((item) => (
            <CatersCard
              key={item.id}
              cater={{
                id: item.cater_id,
                cater_name: item.cater__cater_name,
                cater_email: item.cater__cater_email,
                cater_contact: item.cater__cater_contact,
                cater_photo: item.cater__cater_photo,
                place__district__district_name:
                  item.cater__place__district__district_name,
                place__place_name: item.cater__place__place_name,
                rating: item.rating,
              }}
              request={item}
              showRating={!item.already_rated}
            />
          ))
        )}
      </div>
    </div>
  );
};

export default CompletedRequests;
