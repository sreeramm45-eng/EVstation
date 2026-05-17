import React, { useEffect, useState } from "react";
import styles from "./CreateRequest.module.css";
import axios from "axios";
import { useParams } from "react-router-dom";
import UserNavbar from "../../components/UserNavbar/UserNavbar";

const CreateRequest = () => {
  const [eventDate, setEventDate] = useState("");
  const [eventTime, setEventTime] = useState("");
  const [personsCount, setPersonsCount] = useState("");
  const [deliveryAddress, setDeliveryAddress] = useState("");
  const [remark, setremark] = useState("");

  const [cater, setCater] = useState({});
  const { cid } = useParams();
  const uid = sessionStorage.getItem("uId");

  const loadCater = () => {
    axios
      .get("http://127.0.0.1:8000/CaterList/")
      .then((response) => {
        console.log(response.data);
        const found = response.data.caterListData.find(
          (item) => item.id === Number(cid),
        );

        if (found) {
          setCater(found);
        }
      })
      .catch((error) => {
        console.log("Error loading cater", error);
      });
  };
  useEffect(() => {
    loadCater();
  }, []);

  const submitRequest = () => {
    const data = {
      eventDate: eventDate,
      eventTime: eventTime,
      personsCount: personsCount,
      deliveryAddress: deliveryAddress,
      remark: remark,
      uid: uid,
    };
    axios;
    axios
      .post(`http://127.0.0.1:8000/CreateRequest/${cid}/`, data)
      .then((response) => {
        alert(response.data.message);
        setEventDate("");
        setEventTime("");
        setPersonsCount("");
        setDeliveryAddress("");
        setremark("");
      })
      .catch((error) => {
        console.log("Error creating request", error);
      });
  };

  return (
    <div className={styles.page}>
    <UserNavbar />
      <div className={styles.overlay}></div>

      <div className={styles.container}>
        <div className={styles.leftPanel}>
          {/* <span className={styles.topTag}>Catering Request</span> */}
          <h1 className={styles.title}>Send Your Request</h1>
          {/* <p className={styles.subTitle}>
            Fill the event details and submit your catering request.
          </p> */}

          <div className={styles.previewCard}>
            <img
              src={`http://127.0.0.1:8000/${cater.cater_photo}`}
              alt="catering"
              className={styles.previewImg}
            />
            <div className={styles.previewContent}>
              <h3 className={styles.previewTitle}>{cater.cater_name}</h3>
              <p className={styles.previewText}>
                Premium catering service for weddings, birthdays, corporate
                events, and family functions.
              </p>

              <div className={styles.previewChips}>
                <span className={styles.chip}>Wedding</span>
                <span className={styles.chip}>Birthday</span>
                <span className={styles.chip}>Corporate</span>
              </div>
            </div>
          </div>
        </div>

        <div className={styles.formCard}>
          <h2 className={styles.formTitle}>Create Request</h2>

          <div className={styles.formGrid}>
            <div className={styles.formGroup}>
              <label className={styles.label}>Event Date</label>
              <input
                type="date"
                value={eventDate}
                className={styles.input}
                onChange={(e) => setEventDate(e.target.value)}
              />
            </div>

            <div className={styles.formGroup}>
              <label className={styles.label}>Event Time</label>
              <input
                type="time"
                value={eventTime}
                className={styles.input}
                onChange={(e) => setEventTime(e.target.value)}
              />
            </div>

            <div className={`${styles.formGroup} ${styles.group}`}>
              <label className={styles.label}>Persons Count</label>
              <input
                type="number"
                value={personsCount}
                className={styles.input}
                placeholder="Enter number of persons"
                onChange={(e) => setPersonsCount(e.target.value)}
              />
            </div>

            <div className={`${styles.formGroup} ${styles.fullWidth}`}>
              <label className={styles.label}>Delivery Address</label>
              <textarea
                value={deliveryAddress}
                className={styles.textarea}
                placeholder="Enter full delivery address"
                onChange={(e) => setDeliveryAddress(e.target.value)}
              ></textarea>
            </div>

            <div className={`${styles.formGroup} ${styles.fullWidth}`}>
              <label className={styles.label}>Remark</label>
              <textarea
                value={remark}
                className={styles.textarea}
                placeholder="Enter your remark"
                onChange={(e) => setremark(e.target.value)}
              ></textarea>
            </div>
          </div>

          <div className={styles.actions}>
            <button className={styles.secondaryBtn}>Cancel</button>
            <button className={styles.primaryBtn} onClick={submitRequest}>
              Submit Request
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CreateRequest;
