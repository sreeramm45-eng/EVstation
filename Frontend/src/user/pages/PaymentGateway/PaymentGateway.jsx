import React, { useEffect, useState } from "react";
import styles from "./PaymentGateway.module.css";
import UserNavbar from "../../components/UserNavbar/UserNavbar";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";

const PaymentGateway = () => {
  const [paymentMethod, setPaymentMethod] = useState("card");
  const { id } = useParams();
  const navigate = useNavigate();

  const [booking, setBooking] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const loadAmount = async () => {
    try {
      setLoading(true);
      setError("");

      const res = await axios.get(
        `http://127.0.0.1:8000/GetBookingAmount/${id}/`,
      );

      console.log("Booking amount response:", res.data);

      if (res.data && res.data.status === "success") {
        setBooking(res.data);
      } else {
        setError("Unable to load booking amount");
      }
    } catch (err) {
      console.log(err);
      setError("Failed to fetch booking amount");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (id) {
      loadAmount();
    }
  }, [id]);

  const handlePayment = async () => {
    try {
      const res = await axios.post(
        `http://127.0.0.1:8000/CompletePayment/${id}/`,
        {},
      );

      if (res.data.status === "success") {
        alert("Payment Successful");
        navigate(`/user/payment-success/${id}`, {
          state: {
            bookingId: id,
            amount: booking?.total_amount || 0,
            paymentMethod: paymentMethod,
          },
        });
      } else {
        alert(res.data.message || "Payment Failed");
      }
    } catch (error) {
      console.log(error);
      alert("Payment Failed");
    }
  };

  return (
    <div className={styles.page}>
      <UserNavbar />

      <div className={styles.wrapper}>
        <div className={styles.paymentLayout}>
          <div className={styles.formCard}>
            <div className={styles.formHeader}>
              <p className={styles.kicker}>Secure Payment</p>
              <h2 className={styles.title}>Complete Your Payment</h2>
              <p className={styles.subtitle}>
                Choose your payment method and complete your EV charging slot
                booking securely.
              </p>
            </div>

            <div className={styles.methodTabs}>
              <button
                type="button"
                className={`${styles.methodBtn} ${paymentMethod === "card" ? styles.activeMethod : ""}`}
                onClick={() => setPaymentMethod("card")}
              >
                💳 Card
              </button>

              <button
                type="button"
                className={`${styles.methodBtn} ${paymentMethod === "upi" ? styles.activeMethod : ""}`}
                onClick={() => setPaymentMethod("upi")}
              >
                📱 UPI
              </button>

              <button
                type="button"
                className={`${styles.methodBtn} ${paymentMethod === "bank" ? styles.activeMethod : ""}`}
                onClick={() => setPaymentMethod("bank")}
              >
                🏦 Net Banking
              </button>
            </div>

            {paymentMethod === "card" && (
              <div className={styles.formGrid}>
                <div className={styles.fieldFull}>
                  <label>Cardholder Name</label>
                  <input type="text" placeholder="Enter cardholder name" />
                </div>

                <div className={styles.fieldFull}>
                  <label>Card Number</label>
                  <input type="text" placeholder="1234 5678 9012 3456" />
                </div>

                <div>
                  <label>Expiry Date</label>
                  <input type="text" placeholder="MM/YY" />
                </div>

                <div>
                  <label>CVV</label>
                  <input type="password" placeholder="***" />
                </div>

                <div className={styles.fieldFull}>
                  <label>Billing Address</label>
                  <input type="text" placeholder="Enter billing address" />
                </div>
              </div>
            )}

            {paymentMethod === "upi" && (
              <div className={styles.formGrid}>
                <div className={styles.fieldFull}>
                  <label>UPI ID</label>
                  <input type="text" placeholder="example@upi" />
                </div>

                <div className={styles.upiApps}>
                  <div className={styles.upiApp}>GPay</div>
                  <div className={styles.upiApp}>PhonePe</div>
                  <div className={styles.upiApp}>Paytm</div>
                  <div className={styles.upiApp}>BHIM</div>
                </div>
              </div>
            )}

            {paymentMethod === "bank" && (
              <div className={styles.formGrid}>
                <div className={styles.fieldFull}>
                  <label>Select Bank</label>
                  <select>
                    <option>Choose your bank</option>
                    <option>SBI</option>
                    <option>HDFC Bank</option>
                    <option>ICICI Bank</option>
                    <option>Axis Bank</option>
                  </select>
                </div>
              </div>
            )}

            <div className={styles.secureBox}>
              <span className={styles.secureIcon}>🔒</span>
              <div>
                <strong>100% Secure Payment</strong>
                <p>Your transaction is encrypted and protected.</p>
              </div>
            </div>

            {loading ? (
              <button className={styles.payBtn} disabled>
                Loading amount...
              </button>
            ) : error ? (
              <button className={styles.payBtn} disabled>
                {error}
              </button>
            ) : (
              <button className={styles.payBtn} onClick={handlePayment}>
                Pay ₹{booking?.total_amount ?? 0}
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default PaymentGateway;
