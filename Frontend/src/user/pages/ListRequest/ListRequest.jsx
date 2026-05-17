import React, { useEffect, useState } from "react";
import styles from "./ListRequest.module.css";
import UserNavbar from "../../components/UserNavbar/UserNavbar";
import axios from "axios";
import { useParams } from "react-router-dom";
import { useNavigate } from "react-router-dom";
const ListRequest = () => {

    const [requestList, setRequestList] = useState([]);
    const { cid } = useParams();
    const navigate = useNavigate();
  
    const loadRequest = () => {
    axios
      .get(`http://127.0.0.1:8000/ListRequest/${cid}/`)
      .then((response) => {
        setRequestList(response.data.request_list);
      })
      .catch((error) => {
        console.log("Error loading request", error);
      });
    }

    useEffect(() => {
        loadRequest();
      }, [cid]);

  return (
    <div className={styles.page}>
      <UserNavbar />
      <div className={styles.overlay}></div>

      <div className={styles.container}>
        <div className={styles.header}>
          <span className={styles.topTag}>My Requests</span>
          <h1 className={styles.title}>View Catering Requests</h1>
          <p className={styles.subTitle}>
            Check all your catering requests, cater details, event information,
            status, and total amount in one place.
          </p>
        </div>

        <div className={styles.cardGrid}>
          {requestList.map((item) => (
            <div className={styles.requestCard} key={item.id}>
              <div className={styles.imageWrap}>
                <img
                  src={`http://127.0.0.1:8000/${item.cater__cater_photo}`}
                  alt={item.cater_name}
                  className={styles.caterImg}
                />

                <span
                  className={`${styles.statusBadge} ${
                    item.request_status === "Pending"
                      ? styles.pending
                      : item.request_status === "Accepted"
                        ? styles.accepted
                        : item.request_status === "Rejected"
                          ? styles.rejected
                          : styles.completed
                  }`}
                >
                  {item.request_status}
                </span>
              </div>

              <div className={styles.cardBody}>
                <h3 className={styles.caterName}>{item.cater_name}</h3>

                <div className={styles.contactBox}>
                  <p className={styles.contactText}>{item.cater_email}</p>
                  <p className={styles.contactText}>{item.cater_contact}</p>
                </div>

                <div className={styles.infoGrid}>
                  <div className={styles.infoItem}>
                    <span className={styles.infoLabel}>Event Date</span>
                    <span className={styles.infoValue}>{item.event_date}</span>
                  </div>

                  <div className={styles.infoItem}>
                    <span className={styles.infoLabel}>Event Time</span>
                    <span className={styles.infoValue}>{item.event_time}</span>
                  </div>

                  <div className={`${styles.infoItem} ${styles.Item}`}>
                    <span className={styles.infoLabel}>Persons</span>
                    <span className={styles.infoValue}>{item.persons_count}</span>
                  </div>

                  {/* <div className={styles.infoItem}>
                    <span className={styles.infoLabel}>Amount</span>
                    <span className={styles.amount}>₹{item.total_amount}</span>
                  </div> */}
                </div>

                <div className={styles.addressBox}>
                  <span className={styles.sectionLabel}>Delivery Address</span>
                  <p className={styles.addressText}>{item.delivery_address}</p>
                </div>

                <div className={styles.remarkBox}>
                  <span className={styles.sectionLabel}>Remark</span>
                  <p className={styles.remarkText}>{item.request_remark}</p>
                </div>

                <div className={styles.actions}>
                  <button className={styles.primaryBtn} onClick={() => navigate(`/user/create_item/${item.cater}/${item.id}`)}>Add Food Details</button>
                  {/* <button className={styles.secondaryBtn}>Cancel Request</button> */}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ListRequest;