import React, { useEffect, useRef, useState } from "react";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import styles from "./PaymentSuccess.module.css";
import UserNavbar from "../../components/UserNavbar/UserNavbar";

const PaymentSuccess = () => {
  const navigate = useNavigate();
  const { state } = useLocation();
  const { id } = useParams();

  const canvasRef = useRef(null);
  const animationRef = useRef(null);

  const [countdown, setCountdown] = useState(5);

  const bookingId = id || "N/A";
  const amount = state?.amount || 0;
  const paymentMethod = state?.paymentMethod || "Online";

  const getMethodLabel = () => {
    if (paymentMethod === "upi") return "UPI";
    if (paymentMethod === "bank") return "Net Banking";
    if (paymentMethod === "card") return "Card";
    return "Online";
  };

  useEffect(() => {
    const redirectTimer = setInterval(() => {
      setCountdown((prev) => {
        if (prev <= 1) {
          clearInterval(redirectTimer);
          navigate("/user/user_home");
          return 0;
        }
        return prev - 1;
      });
    }, 5000);

    return () => clearInterval(redirectTimer);
  }, [navigate]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let confetti = [];

    const colors = [
      "#2cffb7",
      "#42d7ff",
      "#ffffff",
      "#8ff7de",
      "#b7fff0",
      "#7dd3fc",
    ];

    const resizeCanvas = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width;
      canvas.height = height;
    };

    const createConfetti = () => {
      confetti = Array.from({ length: 140 }, () => ({
        x: Math.random() * width,
        y: Math.random() * height - height,
        w: 6 + Math.random() * 10,
        h: 10 + Math.random() * 14,
        color: colors[Math.floor(Math.random() * colors.length)],
        speed: 2 + Math.random() * 4,
        drift: -1.5 + Math.random() * 3,
        rotation: Math.random() * Math.PI * 2,
        rotationSpeed: -0.15 + Math.random() * 0.3,
        opacity: 0.65 + Math.random() * 0.35,
      }));
    };

    const drawRoundedRect = (x, y, w, h, r, color, rotation, alpha) => {
      ctx.save();
      ctx.translate(x + w / 2, y + h / 2);
      ctx.rotate(rotation);
      ctx.globalAlpha = alpha;
      ctx.fillStyle = color;

      const rx = -w / 2;
      const ry = -h / 2;

      ctx.beginPath();
      ctx.moveTo(rx + r, ry);
      ctx.lineTo(rx + w - r, ry);
      ctx.quadraticCurveTo(rx + w, ry, rx + w, ry + r);
      ctx.lineTo(rx + w, ry + h - r);
      ctx.quadraticCurveTo(rx + w, ry + h, rx + w - r, ry + h);
      ctx.lineTo(rx + r, ry + h);
      ctx.quadraticCurveTo(rx, ry + h, rx, ry + h - r);
      ctx.lineTo(rx, ry + r);
      ctx.quadraticCurveTo(rx, ry, rx + r, ry);
      ctx.closePath();
      ctx.fill();

      ctx.restore();
    };

    const animate = () => {
      ctx.clearRect(0, 0, width, height);

      confetti.forEach((piece) => {
        piece.y += piece.speed;
        piece.x += piece.drift;
        piece.rotation += piece.rotationSpeed;

        if (piece.y > height + 30) {
          piece.y = -20;
          piece.x = Math.random() * width;
        }

        if (piece.x < -20) piece.x = width + 20;
        if (piece.x > width + 20) piece.x = -20;

        drawRoundedRect(
          piece.x,
          piece.y,
          piece.w,
          piece.h,
          2,
          piece.color,
          piece.rotation,
          piece.opacity
        );
      });

      animationRef.current = requestAnimationFrame(animate);
    };

    resizeCanvas();
    createConfetti();
    animate();

    window.addEventListener("resize", resizeCanvas);

    const stopTimer = setTimeout(() => {
      if (animationRef.current) cancelAnimationFrame(animationRef.current);
      ctx.clearRect(0, 0, width, height);
    }, 4500);

    return () => {
      window.removeEventListener("resize", resizeCanvas);
      clearTimeout(stopTimer);
      if (animationRef.current) cancelAnimationFrame(animationRef.current);
    };
  }, []);

  return (
    <div className={styles.page}>
      <UserNavbar />
      <canvas ref={canvasRef} className={styles.confettiCanvas}></canvas>

      <div className={styles.wrapper}>
        <div className={styles.successCard}>
          <div className={styles.glowOne}></div>
          <div className={styles.glowTwo}></div>

          <div className={styles.topStatus}>
            <span className={styles.liveDot}></span>
            Redirecting in {countdown}s
          </div>

          <div className={styles.heroSection}>
            <div className={styles.chargeOrbWrap}>
              <div className={`${styles.energyRing} ${styles.energyRingOne}`}></div>
              <div className={`${styles.energyRing} ${styles.energyRingTwo}`}></div>

              <div className={styles.chargeOrb}>
                <svg
                  className={styles.boltIcon}
                  viewBox="0 0 64 64"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M36 6L18 34H30L26 58L46 28H34L36 6Z"
                    className={styles.boltPath}
                  />
                </svg>
              </div>
            </div>

            <p className={styles.kicker}>Payment Completed</p>
            <h1 className={styles.title}>Charging Slot Confirmed</h1>
            <p className={styles.subtitle}>
              Your payment was processed successfully and your EV charging booking
              is now confirmed.
            </p>
          </div>

          <div className={styles.receiptCard}>
            <div className={styles.receiptTop}>
              <div>
                <p className={styles.receiptBrand}>EV Charge Pay</p>
                <h3 className={styles.receiptTitle}>Payment Receipt</h3>
              </div>
              <span className={styles.paidBadge}>PAID</span>
            </div>

            <div className={styles.amountBlock}>
              <p className={styles.amountLabel}>Amount Paid</p>
              <h2 className={styles.amountValue}>₹{amount}</h2>
              <p className={styles.amountSub}>
                Transaction completed successfully
              </p>
            </div>

            <div className={styles.receiptRows}>
              <div className={styles.receiptRow}>
                <span>Booking ID</span>
                <strong>#{bookingId}</strong>
              </div>

              <div className={styles.receiptRow}>
                <span>Payment Method</span>
                <strong>{getMethodLabel()}</strong>
              </div>

              <div className={styles.receiptRow}>
                <span>Transaction Status</span>
                <strong className={styles.successText}>Success</strong>
              </div>

              <div className={styles.receiptRow}>
                <span>Service</span>
                <strong>EV Charging Slot</strong>
              </div>
            </div>

            <div className={styles.receiptFooter}>
              <div className={styles.footerChip}>Secured</div>
              <div className={styles.footerChip}>Encrypted</div>
              <div className={styles.footerChip}>Verified</div>
            </div>
          </div>

          <div className={styles.actionGroup}>
            <button
              className={styles.primaryBtn}
              onClick={() => navigate("/user/user_home")}
            >
              Go to Home
            </button>

            <button
              className={styles.secondaryBtn}
              onClick={() => navigate("/user/search_stations")}
            >
              Book Another Slot
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PaymentSuccess;