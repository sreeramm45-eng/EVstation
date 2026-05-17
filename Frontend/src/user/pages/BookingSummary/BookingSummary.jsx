import React, { useEffect, useState } from "react";
import styles from "./BookingSummary.module.css";
import axios from "axios";
import { useParams, useNavigate } from "react-router-dom";
import UserNavbar from "../../components/UserNavbar/UserNavbar";

const BookingSummary = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [data, setData] = useState(null);

  const format12Hour = (time) => {
    if (!time) return "";

    let [h, m] = time.split(":");
    let hour = parseInt(h, 10);
    let ampm = hour >= 12 ? "PM" : "AM";

    hour = hour % 12;
    hour = hour ? hour : 12;

    return `${hour}:${m} ${ampm}`;
  };

  const loadSummary = () => {
    axios
      .get(`http://127.0.0.1:8000/GetBookingSummary/${id}/`)
      .then((res) => {
        setData(res.data);
      })
      .catch((error) => {
        console.log(error);
      });
  };

  const handleProceed = () => {
    axios
      .post("http://127.0.0.1:8000/SaveBookingAmount/", {
        booking_id:id,
        amount:data.amount
      })
      .then((res) => {
        alert(res.data.message);
        navigate(`/user/payment-gateway/${id}/`);
        
      })
      .catch((error) => {
        console.log(error);
      });
  }

  useEffect(() => {
    loadSummary();
  }, []);

  if (!data) {
    return (
      <div className={styles.page}>
        <UserNavbar />
        <div className={styles.loadingWrap}>
          <div className={styles.loadingCard}>Loading booking summary...</div>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.page}>
      <UserNavbar />

      <div className={styles.wrapper}>
        <div className={styles.card}>
          <div className={styles.invoiceHeader}>
            <div className={styles.brandBlock}>
              <span className={styles.kicker}>EV Charging Invoice</span>
              <h2 className={styles.title}>Booking Summary</h2>
              <p className={styles.subtitle}>
                Review your charging session details before proceeding to payment.
              </p>
            </div>

            <div className={styles.invoiceMeta}>
              <div className={styles.metaItem}>
                <span className={styles.metaLabel}>Booking ID:</span> #{id}
              </div>
              <div className={styles.metaItem}>
                <span className={styles.metaLabel}>Status:</span> Pending Payment
              </div>
            </div>
          </div>

          <div className={styles.statusBadge}>
            <span className={styles.statusDot}></span>
            Payment Pending
          </div>

          <div className={styles.section}>
            <h4 className={styles.sectionTitle}>Charging Details</h4>

            <div className={styles.infoGrid}>
              <div className={styles.infoCard}>
                <div className={styles.infoLabel}>Station Name</div>
                <div className={styles.infoValue}>{data.station}</div>
              </div>

              <div className={styles.infoCard}>
                <div className={styles.infoLabel}>Charger Power</div>
                <div className={styles.infoValue}>{data.power} kW</div>
              </div>

              <div className={styles.infoCard}>
                <div className={styles.infoLabel}>Charging Date</div>
                <div className={styles.infoValue}>{data.date}</div>
              </div>

              <div className={styles.infoCard}>
                <div className={styles.infoLabel}>Slot Time</div>
                <div className={styles.infoValue}>
                  {format12Hour(data.start)} - {format12Hour(data.end)}
                </div>
              </div>
            </div>
          </div>

          <div className={styles.section}>
            <h4 className={styles.sectionTitle}>Invoice Details</h4>

            <div className={styles.summaryBox}>
              <div className={`${styles.row} ${styles.headRow}`}>
                <div>Description</div>
                <div className={styles.cellCenter}>Unit</div>
                <div className={styles.cellRight}>Amount</div>
              </div>

              <div className={styles.row}>
                <div>Charging Slot Booking</div>
                <div className={styles.cellCenter}>{data.power} kW</div>
                <div className={styles.cellRight}>₹{data.amount}</div>
              </div>
            </div>

            <div className={styles.totalBox}>
              <div className={styles.totalLabel}>
                <span>Total Payable</span>
                <span className={styles.totalSub}>
                  Inclusive of booking charges
                </span>
              </div>

              <span className={styles.amount}>₹{data.amount}</span>
            </div>
          </div>

          <div className={styles.noteBox}>
            Please check the station name, charger power, selected date, and slot
            time before making payment.
          </div>

          <button
            className={styles.payBtn}
            onClick={handleProceed}
          >
            Proceed to Payment
          </button>
        </div>
      </div>
    </div>
  );
};

export default BookingSummary;