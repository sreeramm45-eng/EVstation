import React, { useEffect, useState } from "react";
import axios from "axios";
import styles from "./BookingReceipt.module.css";
import UserNavbar from "../../components/UserNavbar/UserNavbar";
import { useNavigate, useParams } from "react-router-dom";

const BookingReceipt = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [receipt, setReceipt] = useState(null);
  const [loading, setLoading] = useState(true);

  const loadReceipt = async () => {
    try {
      const res = await axios.get(`http://127.0.0.1:8000/BookingReceipt/${id}/`);

      if (res.data.status === "success") {
        setReceipt(res.data.data);
      }
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadReceipt();
  }, [id]);

  const format12Hour = (time) => {
    if (!time) return "--";

    let [h, m] = time.split(":");
    let hour = parseInt(h, 10);
    let ampm = hour >= 12 ? "PM" : "AM";

    hour = hour % 12;
    hour = hour ? hour : 12;

    return `${hour}:${m} ${ampm}`;
  };

  if (loading) {
    return (
      <div className={styles.page}>
        <UserNavbar />
        <div className={styles.loadingBox}>Loading receipt...</div>
      </div>
    );
  }

  if (!receipt) {
    return (
      <div className={styles.page}>
        <UserNavbar />
        <div className={styles.loadingBox}>Receipt not found</div>
      </div>
    );
  }

  return (
    <div className={styles.page}>
      <UserNavbar />

      <div className={styles.wrapper}>
        <div className={styles.card}>
          <div className={styles.topHeader}>
            <div>
              <p className={styles.kicker}>EV Charge Pay</p>
              <h1 className={styles.title}>Booking Receipt</h1>
              <p className={styles.subtitle}>
                Complete payment and charging session details for your booking.
              </p>
            </div>

            <span className={styles.paidBadge}>{receipt.payment_status}</span>
          </div>

          <div className={styles.amountSection}>
            <p className={styles.amountLabel}>Total Amount Paid</p>
            <h2 className={styles.amount}>₹{receipt.total_amount}</h2>
            <p className={styles.amountSub}>Payment recorded successfully</p>
          </div>

          <div className={styles.grid}>
            <div className={styles.infoCard}>
              <span className={styles.infoLabel}>Booking ID</span>
              <strong className={styles.infoValue}>#{receipt.id}</strong>
            </div>

            <div className={styles.infoCard}>
              <span className={styles.infoLabel}>User</span>
              <strong className={styles.infoValue}>{receipt.user_name}</strong>
            </div>

            <div className={styles.infoCard}>
              <span className={styles.infoLabel}>Station</span>
              <strong className={styles.infoValue}>{receipt.station_name}</strong>
            </div>

            <div className={styles.infoCard}>
              <span className={styles.infoLabel}>Charger Type</span>
              <strong className={styles.infoValue}>{receipt.charger_type}</strong>
            </div>

            <div className={styles.infoCard}>
              <span className={styles.infoLabel}>Charging Date</span>
              <strong className={styles.infoValue}>{receipt.charging_date}</strong>
            </div>

            <div className={styles.infoCard}>
              <span className={styles.infoLabel}>Slot Time</span>
              <strong className={styles.infoValue}>
                {format12Hour(receipt.slot_start_time)} - {format12Hour(receipt.slot_end_time)}
              </strong>
            </div>

            <div className={styles.infoCard}>
              <span className={styles.infoLabel}>Charging Start</span>
              <strong className={styles.infoValue}>
                {receipt.charging_start || "Not Started"}
              </strong>
            </div>

            <div className={styles.infoCard}>
              <span className={styles.infoLabel}>Charging End</span>
              <strong className={styles.infoValue}>
                {receipt.charging_end || "Not Ended"}
              </strong>
            </div>

            <div className={styles.infoCard}>
              <span className={styles.infoLabel}>Booking Status</span>
              <strong className={styles.infoValue}>{receipt.booking_status}</strong>
            </div>

            <div className={styles.infoCard}>
              <span className={styles.infoLabel}>Payment Status</span>
              <strong className={styles.infoValue}>{receipt.payment_status}</strong>
            </div>
          </div>

          <div className={styles.footerActions}>
            <button
              className={styles.primaryBtn}
              onClick={() => window.print()}
            >
              Print Receipt
            </button>

            <button
              className={styles.secondaryBtn}
              onClick={() => navigate("/user/view-bookings")}
            >
              Back to Bookings
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BookingReceipt;