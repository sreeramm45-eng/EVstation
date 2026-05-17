import React, { useEffect, useState } from "react";
import axios from "axios";
import styles from "./ViewBookings.module.css";
import UserNavbar from "../../components/UserNavbar/UserNavbar";
import { useNavigate } from "react-router-dom";
import ChargingSimulator from "../../components/ChargingSimulator/ChargingSimulator";

const ViewBookings = () => {
  const [bookings, setBookings] = useState([]);
  const [activeCharging, setActiveCharging] = useState(null);
  const navigate = useNavigate();

  const uid = sessionStorage.getItem("uId");

  const loadBookings = async () => {
    try {
      if (!uid) {
        console.log("User id not found in sessionStorage");
        return [];
      }

      const res = await axios.get(
        `http://127.0.0.1:8000/UserBookingList/${uid}/`
      );

      if (res.data.status === "success") {
        setBookings(res.data.data);
        return res.data.data;
      }

      return [];
    } catch (error) {
      console.log(error);
      return [];
    }
  };

  useEffect(() => {
    loadBookings();
  }, []);

  useEffect(() => {
    const timer = setInterval(() => {
      setBookings((prev) =>
        prev.map((item) => {
          if (item.booking_status !== "Charging" || !item.charging_start) {
            return item;
          }

          const start = new Date(item.charging_start.replace(" ", "T"));
          const now = new Date();

          const diffMs = now - start;
          const diffSec = Math.max(0, Math.floor(diffMs / 1000));

          const hours = String(Math.floor(diffSec / 3600)).padStart(2, "0");
          const minutes = String(Math.floor((diffSec % 3600) / 60)).padStart(
            2,
            "0"
          );
          const seconds = String(diffSec % 60).padStart(2, "0");

          const elapsed = `${hours}:${minutes}:${seconds}`;
          const batteryNow = Math.min(100, 20 + diffSec * 0.35);

          return {
            ...item,
            live_elapsed: elapsed,
            live_battery: batteryNow,
          };
        })
      );
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const handlePayNow = (bookingId, amount) => {
    navigate(`/user/payment-gateway/${bookingId}`, {
      state: { amount },
    });
  };

  const handleStartCharging = async (bookingId) => {
    try {
      const res = await axios.post(
        `http://127.0.0.1:8000/StartCharging/${bookingId}/`,
        {}
      );

      if (res.data.status === "success") {
        const updatedBookings = await loadBookings();

        const startedBooking = updatedBookings.find(
          (b) => Number(b.id) === Number(bookingId)
        );

        if (startedBooking) {
          setActiveCharging(startedBooking);
        }

        alert("Charging started successfully");
      } else {
        alert(res.data.message || "Unable to start charging");
      }
    } catch (error) {
      console.log(error);
      alert("Failed to start charging");
    }
  };

  const handleEndCharging = async (bookingId, isAuto = false) => {
    try {
      const res = await axios.post(
        `http://127.0.0.1:8000/EndCharging/${bookingId}/`,
        {}
      );

      if (res.data.status === "success") {
        setActiveCharging(null);
        await loadBookings();

        if (isAuto) {
          alert("Allocated slot time finished. Charging ended automatically.");
        } else {
          alert("Charging ended successfully");
        }
      } else {
        alert(res.data.message || "Unable to end charging");
      }
    } catch (error) {
      console.log(error);
      alert("Failed to end charging");
    }
  };

  const handleReceipt = (bookingId) => {
    navigate(`/user/booking-receipt/${bookingId}`);
  };

  const getBookingStatusClass = (status) => {
    if (status === "Pending") return styles.pending;
    if (status === "Accepted") return styles.accepted;
    if (status === "Charging") return styles.charging;
    if (status === "Completed") return styles.completed;
    if (status === "Cancelled") return styles.cancelled;
    return "";
  };

  const getPaymentStatusClass = (status) => {
    if (status === "Paid") return styles.paid;
    if (status === "Pending") return styles.unpaid;
    if (status === "Failed") return styles.failed;
    return "";
  };

  const openChargingModal = async (item) => {
    const updatedBookings = await loadBookings();
    const latestBooking = updatedBookings.find(
      (b) => Number(b.id) === Number(item.id)
    );

    setActiveCharging(latestBooking || item);
  };

  const renderActions = (item) => {
    if (item.payment_status === "Pending") {
      return (
        <button
          className={`${styles.actionBtn} ${styles.payBtn}`}
          onClick={() => handlePayNow(item.id, item.total_amount)}
        >
          Pay Now
        </button>
      );
    }

    if (item.payment_status === "Paid" && item.booking_status === "Accepted") {
      return (
        <button
          className={`${styles.actionBtn} ${styles.startBtn}`}
          onClick={() => handleStartCharging(item.id)}
        >
          Start Charging
        </button>
      );
    }

    if (item.booking_status === "Charging") {
      return (
        <div className={styles.actionStack}>
          <button
            className={`${styles.actionBtn} ${styles.liveBtn}`}
            onClick={() => openChargingModal(item)}
          >
            Open Live View
          </button>

          <button
            className={`${styles.actionBtn} ${styles.endBtn}`}
            onClick={() => handleEndCharging(item.id)}
          >
            End Charging
          </button>

          <div className={styles.liveBox}>
            <div className={styles.timer}>
              ⏱ {item.live_elapsed || "00:00:00"}
            </div>

            <div className={styles.batteryWrap}>
              <div className={styles.batteryLabel}>
                🔋 {Math.floor(item.live_battery ?? 20)}%
              </div>
              <div className={styles.batteryBar}>
                <div
                  className={styles.batteryFill}
                  style={{ width: `${item.live_battery ?? 20}%` }}
                ></div>
              </div>
            </div>
          </div>
        </div>
      );
    }

    if (item.booking_status === "Completed") {
      return (
        <button
          className={`${styles.actionBtn} ${styles.receiptBtn}`}
          onClick={() => handleReceipt(item.id)}
        >
          Receipt
        </button>
      );
    }

    return <span className={styles.naText}>--</span>;
  };

  return (
    <div className={styles.page}>
      <UserNavbar />

      <div className={styles.container}>
        <div className={styles.header}>
          <p className={styles.kicker}>User Dashboard</p>
          <h2 className={styles.title}>My Bookings</h2>
          <p className={styles.subtitle}>
            View your EV charging slot bookings, payment details, and charging
            session status.
          </p>
        </div>

        <div className={styles.tableCard}>
          <div className={styles.tableWrapper}>
            <table className={styles.table}>
              <thead>
                <tr>
                  <th>Sl No</th>
                  <th>Station</th>
                  <th>Charger</th>
                  <th>Date</th>
                  <th>Slot</th>
                  <th>Charging Start</th>
                  <th>Charging End</th>
                  <th>Amount</th>
                  <th>Booking Status</th>
                  <th>Payment Status</th>
                  <th>Action</th>
                </tr>
              </thead>

              <tbody>
                {bookings.length > 0 ? (
                  bookings.map((item, index) => (
                    <tr key={item.id}>
                      <td>{index + 1}</td>
                      <td>{item.station_name}</td>
                      <td>{item.charger_type}</td>
                      <td>{item.charging_date}</td>
                      <td>
                        {item.slot_start_time || "--"} -{" "}
                        {item.slot_end_time || "--"}
                      </td>
                      <td>{item.charging_start || "Not Started"}</td>
                      <td>{item.charging_end || "Not Ended"}</td>
                      <td className={styles.amount}>₹{item.total_amount}</td>
                      <td>
                        <span
                          className={`${styles.statusBadge} ${getBookingStatusClass(
                            item.booking_status
                          )}`}
                        >
                          {item.booking_status}
                        </span>
                      </td>
                      <td>
                        <span
                          className={`${styles.statusBadge} ${getPaymentStatusClass(
                            item.payment_status
                          )}`}
                        >
                          {item.payment_status}
                        </span>
                      </td>
                      <td>{renderActions(item)}</td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="11" className={styles.noData}>
                      No bookings found
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {activeCharging && activeCharging.charging_start && (
        <div
          className={styles.modalOverlay}
          onClick={() => setActiveCharging(null)}
        >
          <div
            className={styles.modalContent}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              className={styles.closeBtn}
              onClick={() => setActiveCharging(null)}
            >
              ×
            </button>

            <div className={styles.modalTopInfo}>
              <div className={styles.modalInfo}>
                <strong>{activeCharging.station_name}</strong>
                <span>{activeCharging.charger_type}</span>
              </div>

              <button
                className={`${styles.actionBtn} ${styles.endBtn}`}
                onClick={() => handleEndCharging(activeCharging.id)}
              >
                End Charging
              </button>
            </div>

            <ChargingSimulator
              startTime={activeCharging.charging_start}
              chargingDate={activeCharging.charging_date}
              slotEndTime={activeCharging.slot_end_time}
              bookingId={activeCharging.id}
              onAutoEnd={handleEndCharging}
            />
          </div>
        </div>
      )}
    </div>
  );
};

export default ViewBookings;