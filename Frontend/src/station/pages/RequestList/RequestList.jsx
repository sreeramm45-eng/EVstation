import React, { useEffect, useState } from "react";
import styles from "./RequestList.module.css";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import CaterNavbar from "../../components/CaterNavbar/CaterNavbar";

const RequestList = () => {
  const [requests, setRequests] = useState([]);
  const navigate = useNavigate();
  const cid = sessionStorage.getItem("cId");

  const loadRequests = () => {
    axios
      .get(`http://127.0.0.1:8000/RequestList/${cid}/`)
      .then((response) => {
        setRequests(response.data.request_data);
      })
      .catch((error) => {
        console.log("Error loading requests", error);
      });
  };

  useEffect(() => {
    loadRequests();
  }, [cid]);

  const acceptRequest = (rid) => {
    axios
      .post(`http://127.0.0.1:8000/AcceptRequest/${rid}/`)
      .then((response) => {
        alert(response.data.message);
        loadRequests();
      })
      .catch((error) => {
        console.log("Error accepting request", error);
      });
  };

  const rejectRequest = (rid) => {
    axios
      .post(`http://127.0.0.1:8000/RejectRequest/${rid}/`)
      .then((response) => {
        alert(response.data.message);
        loadRequests();
      })
      .catch((error) => {
        console.log("Error rejecting request", error);
      });
  };


  const completeRequest = (rid) => {
    axios
      .post(`http://127.0.0.1:8000/CompleteRequest/${rid}/`)
      .then((response) => {
        alert(response.data.message);
        loadRequests();
      })
      .catch((error) => {
        console.log("Error completing request", error);
      });
  };

  return (
    <div className={styles.page}>
      <CaterNavbar />
      <div className={styles.card}>
        <div className={styles.top}>
          <h2 className={styles.title}>Customer Order Requests</h2>
          <button className={styles.backBtn} onClick={() => navigate(-1)}>
            Back
          </button>
        </div>

        {requests.length === 0 ? (
          <p>No requests found</p>
        ) : (
          requests.map((req) => (
            <div className={styles.requestBlock} key={req.id}>
              <div className={styles.requestHeader}>
                <div className={styles.userBox}>
                  <img
                    src={`http://127.0.0.1:8000${req.user_photo}`}
                    alt={req.user_name}
                    className={styles.userImg}
                  />

                  <div>
                    <h3 className={styles.userName}>{req.user_name}</h3>
                    <p className={styles.userText}>{req.user_contact}</p>
                    <p className={styles.userText}>
                      Persons: {req.persons_count}
                    </p>
                  </div>
                </div>

                <span
                  className={`${styles.statusBadge} ${
                    req.request_status === "Pending"
                      ? styles.pending
                      : req.request_status === "Accepted"
                        ? styles.accepted
                        : req.request_status === "Rejected"
                          ? styles.rejected
                          : styles.completed
                  }`}
                >
                  {req.request_status}
                </span>
              </div>

              <div className={styles.infoGrid}>
                <div className={styles.infoItem}>
                  <span className={styles.infoLabel}>Event Date</span>
                  <span className={styles.infoValue}>{req.event_date}</span>
                </div>

                <div className={styles.infoItem}>
                  <span className={styles.infoLabel}>Event Time</span>
                  <span className={styles.infoValue}>{req.event_time}</span>
                </div>

                <div className={styles.infoItem}>
                  <span className={styles.infoLabel}>Address</span>
                  <span className={styles.infoValue}>
                    {req.delivery_address}
                  </span>
                </div>

                <div className={styles.infoItem}>
                  <span className={styles.infoLabel}>Total Amount</span>
                  <span className={styles.infoValue}>₹ {req.total_amount}</span>
                </div>
              </div>

              <div className={styles.remarkBox}>
                <span className={styles.infoLabel}>Remark</span>
                <p className={styles.remarkText}>{req.request_remark || "-"}</p>
              </div>

              <div className={styles.tableContainer}>
                <table className={styles.table}>
                  <thead>
                    <tr>
                      <th>Photo</th>
                      <th>Food Name</th>
                      <th>Category</th>
                      <th>Subcategory</th>
                      <th>Quantity</th>
                      <th>Unit</th>
                      <th>Price</th>
                      <th>Note</th>
                    </tr>
                  </thead>
                  <tbody>
                    {req.items.map((item) => (
                      <tr key={item.id}>
                        <td>
                          <img
                            src={`http://127.0.0.1:8000/${item.food_menu__food_image}`}
                            alt={item.food_menu__menu_name}
                            className={styles.foodImg}
                          />
                        </td>
                        <td>{item.food_menu__menu_name}</td>
                        <td>
                          {item.food_menu__subcategory__category__category_name}
                        </td>
                        <td>
                          {item.food_menu__subcategory__sub_category_name}
                        </td>
                        <td>{item.quantity}</td>
                        <td>{item.quantity_unit}</td>
                        <td>₹ {item.item_price}</td>
                        <td>{item.special_note || "-"}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className={styles.actionBtns}>
                <button
                  className={styles.acceptBtn}
                  onClick={() => acceptRequest(req.id)}
                  disabled={req.request_status === "Accepted"}
                >
                  Accept
                </button>

                <button
                  className={styles.rejectBtn}
                  onClick={() => rejectRequest(req.id)}
                  disabled={req.request_status === "Rejected"}
                >
                  Reject
                </button>

                <button
                  className={styles.completeBtn}
                  onClick={() => completeRequest(req.id)}
                  disabled={req.request_status === "Completed"}
                >
                  Complete
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default RequestList;
