import React, { useEffect, useState } from "react";
import style from "./BookingList.module.css";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import StationNavbar from "../../components/StationNavbar/StationNavbar";

const BookingList = () => {
  const navigate = useNavigate();
  const [bookingList, setBookingList] = useState([]);

  const sid = sessionStorage.getItem("sId");

  const loadBookingList = () => {
    axios
      .get(`http://127.0.0.1:8000/BookingList/${sid}/`)
      .then((response) => {
        setBookingList(response.data.data);
      })
      .catch((error) => {
        console.error("Error loading data:", error);
      });
  };

  useEffect(() => {
    loadBookingList();
  }, []);

  /* =========================
     STATUS STYLE FUNCTIONS
  ========================= */

  const getBookingStatusStyle = (status) => {
    switch (status) {
      case "Pending":
        return style.pending;
      case "Accepted":
        return style.accepted;
      case "Charging":
        return style.charging;
      case "Completed":
        return style.completed;
      case "Cancelled":
        return style.cancelled;
      default:
        return "";
    }
  };

  const getPaymentStatusStyle = (status) => {
    switch (status) {
      case "Paid":
        return style.paid;
      case "Pending":
        return style.pending;
      case "Failed":
        return style.cancelled;
      default:
        return "";
    }
  };

  return (
    <div className={style.page}>
      <StationNavbar />

      <div className={style.card}>
        {/* TOP */}
        <div className={style.top}>
          <div>
            <p className={style.tag}>EV Charging Station</p>
            <h2 className={style.title}>Booking List</h2>
          </div>

          <button className={style.backBtn} onClick={() => navigate(-1)}>
            ← Back
          </button>
        </div>

        {/* TABLE */}
        <div className={style.tableWrap}>
          <div className={style.tableResponsive}>
            <table className={style.listTable}>
              <thead>
                <tr>
                  <th>SLNO</th>
                  <th>User</th>
                  <th>Charger Power</th>
                  <th>Date</th>
                  <th>Start Time</th>
                  <th>End Time</th>
                  <th>Total Amount</th>
                  <th>Booking Status</th>
                  <th>Payment Status</th>
                </tr>
              </thead>

              <tbody>
                {bookingList.length > 0 ? (
                  bookingList.map((booking, index) => (
                    <tr key={booking.id}>
                      <td>{index + 1}</td>

                      <td>{booking.user__user_name}</td>

                      <td>{booking.charger__power_output_kw} kW</td>

                      <td>{booking.charging_date}</td>

                      <td>{booking.slot_start_time}</td>

                      <td>{booking.slot_end_time}</td>

                      <td>₹{booking.total_amount}</td>

                      {/* Booking Status */}
                      <td>
                        <span
                          className={getBookingStatusStyle(
                            booking.booking_status
                          )}
                        >
                          {booking.booking_status}
                        </span>
                      </td>

                      {/* Payment Status */}
                      <td>
                        <span
                          className={getPaymentStatusStyle(
                            booking.payment_status
                          )}
                        >
                          {booking.payment_status}
                        </span>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="9" className={style.emptyRow}>
                      No Bookings Found
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BookingList;