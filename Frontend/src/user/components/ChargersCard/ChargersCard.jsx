import React from "react";
import styles from "./ChargersCard.module.css";
import { useNavigate } from "react-router-dom";


const ChargersCard = ({ charger }) => {

  const navigate = useNavigate();
  
  const handleBookSlot = () => {
    navigate(`/user/book_slot/${charger.id}/`)
  };

  return (
    <div className={styles.innerCard}>
      <div className={styles.glow1} />
      <div className={styles.glow2} />

      <span className={styles.verifiedBadge}>Approved ✅</span>

      {/* TOP */}
      <div className={styles.bTop}>
        <img
          src={`http://127.0.0.1:8000/${charger.station__station_photo}`}
          alt="station"
          className={styles.bAvatar}
        />

        <div className={styles.bInfo}>
          <div className={styles.nameRow}>
            <div className={styles.bName}>{charger.station__station_name}</div>
          </div>

          {/* Charger Type */}
          <div className={styles.tagContainer}>
            <span className={styles.tagDistrict}>
              ⚡ {charger.subcategory__category__category_name || "-"}
            </span>

            <span className={styles.tagPlace}>
              🔌 {charger.subcategory__sub_category_name || "-"}
            </span>
          </div>
        </div>
      </div>

      {/* BODY */}
      <div className={styles.bBody}>
        <div className={styles.bDesc}>
          <div className={styles.descTitle}>Contact Details</div>

          <div className={styles.contactRow}>
            <span className={styles.iconBubble}>📞</span>
            <span className={styles.contactText}>
              {charger.station__station_contact || "Not added"}
            </span>
          </div>

          <div className={styles.contactRow}>
            <span className={styles.iconBubble}>✉️</span>
            <span className={styles.contactText}>
              {charger.station__station_email || "Not added"}
            </span>
          </div>

          <div className={styles.contactRow}>
            <span className={styles.iconBubble}>📍</span>
            <span className={styles.contactText}>
              {charger.distance?.toFixed(2)} km away
            </span>
          </div>

          <div className={styles.contactRow}>
            <span className={styles.iconBubble}>⚡</span>
            <span className={styles.contactText}>
              {charger.power_output_kw} kW
            </span>
          </div>

          <div className={styles.contactRow}>
            <span className={styles.iconBubble}>💰</span>
            <span className={styles.contactText}>
              ₹ {charger.price_per_kwh} / kWh
            </span>
          </div>
        </div>

        {/* ACTION */}
        <div className={styles.bActions}>
          <button
            className={styles.requestBtn}
            type="button"
            onClick={handleBookSlot}
          >
            Book Slot
          </button>
        </div>
      </div>
    </div>
  );
};

export default ChargersCard;
