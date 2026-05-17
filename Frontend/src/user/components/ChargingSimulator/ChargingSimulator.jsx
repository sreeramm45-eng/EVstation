import React, { useEffect, useState } from "react";
import styles from "./ChargingSimulator.module.css";

const ChargingSimulator = ({
  startTime,
  chargingDate,
  slotEndTime,
  bookingId,
  onAutoEnd,
}) => {
  const [elapsed, setElapsed] = useState("00:00:00");
  const [battery, setBattery] = useState(20);
  const [power, setPower] = useState(22.4);
  const [energy, setEnergy] = useState(0);
  const [bars, setBars] = useState([52, 68, 74, 61, 83, 72, 65, 78]);
  const [autoEnded, setAutoEnded] = useState(false);

  useEffect(() => {
    if (!startTime) return;

    const parsedStart = new Date(String(startTime).replace(" ", "T"));
    if (isNaN(parsedStart.getTime())) return;

    const timer = setInterval(() => {
      const now = new Date();
      const diffSec = Math.max(0, Math.floor((now - parsedStart) / 1000));

      const hours = String(Math.floor(diffSec / 3600)).padStart(2, "0");
      const minutes = String(Math.floor((diffSec % 3600) / 60)).padStart(2, "0");
      const seconds = String(diffSec % 60).padStart(2, "0");
      setElapsed(`${hours}:${minutes}:${seconds}`);

      const nextBattery = Math.min(100, 20 + diffSec * 0.35);
      setBattery(nextBattery);

      const livePower = Number((22 + Math.sin(diffSec / 4) * 1.8).toFixed(1));
      setPower(livePower);

      const kwh = (diffSec / 3600) * livePower;
      setEnergy(Number(kwh.toFixed(2)));

      setBars((prev) =>
        prev.map((_, i) => {
          const value = 45 + Math.abs(Math.sin(diffSec / 3 + i)) * 45;
          return Math.round(value);
        })
      );
    }, 1000);

    return () => clearInterval(timer);
  }, [startTime]);

  useEffect(() => {
    if (!chargingDate || !slotEndTime || !bookingId || !onAutoEnd) return;
    if (autoEnded) return;

    const autoTimer = setInterval(() => {
      const now = new Date();
      const slotEnd = new Date(`${chargingDate}T${slotEndTime}:00`);

      if (now >= slotEnd) {
        setAutoEnded(true);
        onAutoEnd(bookingId, true);
      }
    }, 1000);

    return () => clearInterval(autoTimer);
  }, [chargingDate, slotEndTime, bookingId, onAutoEnd, autoEnded]);

  const circleRadius = 54;
  const circumference = 2 * Math.PI * circleRadius;
  const dashOffset = circumference - (battery / 100) * circumference;

  return (
    <div className={styles.pageCenter}>
      <div className={styles.screen}>
        <div className={styles.topRow}>
          <div>
            <p className={styles.kicker}>Live Charging Session</p>
            <h2 className={styles.title}>EV Charging Control Panel</h2>
          </div>

          <div className={styles.liveBadge}>
            <span className={styles.liveDot}></span>
            Charging Live
          </div>
        </div>

        <div className={styles.heroGrid}>
          <div className={styles.meterCard}>
            <div className={styles.circularWrap}>
              <svg className={styles.circularSvg} viewBox="0 0 140 140">
                <circle
                  className={styles.meterTrack}
                  cx="70"
                  cy="70"
                  r={circleRadius}
                />
                <circle
                  className={styles.meterProgress}
                  cx="70"
                  cy="70"
                  r={circleRadius}
                  strokeDasharray={circumference}
                  strokeDashoffset={dashOffset}
                />
              </svg>

              <div className={styles.meterText}>
                <strong>{Math.floor(battery)}%</strong>
                <span>Battery</span>
              </div>
            </div>

            <div className={styles.statsMini}>
              <div>
                <span>Time</span>
                <strong>{elapsed}</strong>
              </div>
              <div>
                <span>Power</span>
                <strong>{power} kW</strong>
              </div>
            </div>
          </div>

          <div className={styles.centerScene}>
            <div className={styles.roadGlow}></div>

            <div className={styles.charger}>
              <div className={styles.chargerHead}></div>
              <div className={styles.chargerDisplay}>
                <span>{Math.floor(battery)}%</span>
              </div>
              <div className={styles.chargerFlash}>⚡</div>
            </div>

            <div className={styles.cableStage}>
              <svg
                className={styles.cable}
                viewBox="0 0 520 170"
                preserveAspectRatio="none"
              >
                <path
                  d="M15 95 C 105 25, 190 25, 270 95 S 420 165, 505 95"
                  className={styles.cableBase}
                />
                <path
                  d="M15 95 C 105 25, 190 25, 270 95 S 420 165, 505 95"
                  className={styles.cableEnergy}
                />
              </svg>

              <span className={`${styles.particle} ${styles.p1}`}></span>
              <span className={`${styles.particle} ${styles.p2}`}></span>
              <span className={`${styles.particle} ${styles.p3}`}></span>

              <span className={`${styles.spark} ${styles.s1}`}>⚡</span>
              <span className={`${styles.spark} ${styles.s2}`}>⚡</span>
              <span className={`${styles.spark} ${styles.s3}`}>⚡</span>
            </div>

            <div className={styles.carZone}>
              <div className={styles.carAura}></div>

              <div className={styles.car}>
                <div className={styles.carRoof}></div>
                <div className={styles.carBody}>
                  <div className={styles.winFront}></div>
                  <div className={styles.winRear}></div>
                  <div className={styles.port}></div>
                </div>
                <div className={styles.wheelLeft}></div>
                <div className={styles.wheelRight}></div>
              </div>
            </div>
          </div>

          <div className={styles.graphCard}>
            <div className={styles.graphHeader}>
              <span>Charging Power Graph</span>
              <strong>{power} kW</strong>
            </div>

            <div className={styles.barGraph}>
              {bars.map((bar, index) => (
                <div key={index} className={styles.barCol}>
                  <div
                    className={styles.bar}
                    style={{ height: `${bar}%` }}
                  ></div>
                </div>
              ))}
            </div>

            <div className={styles.graphFooter}>
              <span>Energy Delivered</span>
              <strong>{energy} kWh</strong>
            </div>
          </div>
        </div>

        <div className={styles.infoGrid}>
          <div className={styles.infoCard}>
            <span>Elapsed Time</span>
            <strong>⏱ {elapsed}</strong>
          </div>

          <div className={styles.infoCard}>
            <span>Charging Power</span>
            <strong>⚡ {power} kW</strong>
          </div>

          <div className={styles.infoCard}>
            <span>Energy Delivered</span>
            <strong>🔌 {energy} kWh</strong>
          </div>

          <div className={styles.infoCard}>
            <span>Battery Status</span>
            <strong>🔋 {Math.floor(battery)}%</strong>
          </div>
        </div>

        <div className={styles.progressCard}>
          <div className={styles.progressHead}>
            <span>Battery Progress</span>
            <strong>{Math.floor(battery)}%</strong>
          </div>

          <div className={styles.progressTrack}>
            <div
              className={styles.progressFill}
              style={{ width: `${battery}%` }}
            ></div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ChargingSimulator;