import React from "react";
import { useNavigate } from "react-router-dom";
import styles from "./StationHomePage.module.css";
import StationNavbar from "../../components/StationNavbar/StationNavbar";

const StationHomePage = () => {
  const name = sessionStorage.getItem("sName");
  const navigate = useNavigate();

  const quickStats = [
    { label: "Total Sessions", value: "1,284", icon: "⚡" },
    { label: "Active Chargers", value: "12", icon: "🔌" },
    { label: "Pending Bookings", value: "8", icon: "⏳" },
    { label: "Station Rating", value: "4.9", icon: "⭐" },
  ];

  const services = [
    {
      title: "Fast DC Charging",
      desc: "High-speed charging support for EV users who need quick turnaround times.",
      icon: "⚡",
    },
    {
      title: "AC Charging Bays",
      desc: "Efficient and affordable charging solutions for regular day-to-day EV usage.",
      icon: "🔋",
    },
    {
      title: "Smart Booking Access",
      desc: "Allow users to reserve slots, reduce waiting, and manage station traffic easily.",
      icon: "📲",
    },
  ];

  const upcoming = [
    { title: "Tesla Model 3", meta: "Today • 3:30 PM • Bay 04", status: "Pending" },
    { title: "MG ZS EV", meta: "Today • 4:15 PM • Bay 02", status: "Confirmed" },
    { title: "Tata Nexon EV", meta: "Today • 5:10 PM • Bay 01", status: "Pending" },
  ];

  return (
    <>
      <StationNavbar />

      <div className={styles.page}>
        <div className={styles.bgGlowOne}></div>
        <div className={styles.bgGlowTwo}></div>

        <div className={styles.container}>
          <div className={styles.hero}>
            <div className={styles.heroContent}>
              <span className={styles.badge}>EV Station Dashboard</span>
              <h1>
                Welcome back, <span>{name || "Station Owner"}</span> ⚡
              </h1>
              <p>
                Monitor charging sessions, manage station slots, handle bookings,
                and keep your EV charging station running smoothly with a modern dashboard.
              </p>

              <div className={styles.heroButtons}>
                <button
                  className={styles.primaryBtn}
                  onClick={() => navigate("/station/booking_list")}
                >
                  View Bookings
                </button>

                <button
                  className={styles.secondaryBtn}
                  onClick={() => navigate("/station/station_profile")}
                >
                  Station Profile
                </button>
              </div>
            </div>

            <div className={styles.heroCard}>
              <div className={styles.heroMiniTitle}>Today’s Insight</div>
              <h3>Keep chargers active & visible</h3>
              <p>
                Updated slot status, clear pricing, and fast service improve trust
                and increase charging session bookings.
              </p>

              <div className={styles.progressWrap}>
                <div className={styles.progressTop}>
                  <span>Station Performance</span>
                  <span>86%</span>
                </div>
                <div className={styles.progressBar}>
                  <div className={styles.progressFill}></div>
                </div>
              </div>
            </div>
          </div>

          <section className={styles.section1}>
            <div className={styles.sectionHead}>
              <div>
                <p className={styles.sectionTag}>Overview</p>
                <h2>Quick Stats</h2>
              </div>
              <span className={styles.sectionText}>Your station at a glance</span>
            </div>

            <div className={styles.statsGrid}>
              {quickStats.map((s) => (
                <div key={s.label} className={styles.statCard}>
                  <div className={styles.statIcon}>{s.icon}</div>
                  <div className={styles.statValue}>{s.value}</div>
                  <div className={styles.statLabel}>{s.label}</div>
                </div>
              ))}
            </div>
          </section>

          <section className={styles.section}>
            <div className={styles.sectionHead}>
              <div>
                <p className={styles.sectionTag}>Shortcuts</p>
                <h2>Quick Actions</h2>
              </div>
              <span className={styles.sectionText}>Start your common tasks here</span>
            </div>

            <div className={styles.actionsGrid}>
              <div className={styles.actionCard}>
                <div className={styles.actionIcon}>🔌</div>
                <h3>Manage Chargers</h3>
                <p>Update charger availability, connector types, and pricing details.</p>
                <button
                  className={styles.primaryBtn}
                  onClick={() => navigate("/station/add_charger")}
                >
                  Open Chargers
                </button>
              </div>

              <div className={styles.actionCard}>
                <div className={styles.actionIcon}>📋</div>
                <h3>View Sessions</h3>
                <p>Track current bookings, charging requests, and completed sessions.</p>
                <button
                  className={styles.primaryBtn}
                  onClick={() => navigate("/station/booking_list")}
                >
                  Open Sessions
                </button>
              </div>

              <div className={styles.actionCard}>
                <div className={styles.actionIcon}>🏢</div>
                <h3>Station Profile</h3>
                <p>Update station info, contact details, operating hours, and images.</p>
                <button
                  className={styles.primaryBtn}
                  onClick={() => navigate("/station/station_profile")}
                >
                  Open Profile
                </button>
              </div>
            </div>
          </section>

          <div className={styles.twoCol}>
            <div className={styles.panel}>
              <div className={styles.panelHead}>
                <div>
                  <p className={styles.sectionTag}>Charging Services</p>
                  <h2>Station Features</h2>
                </div>
              </div>

              <div className={styles.list}>
                {services.map((x) => (
                  <div key={x.title} className={styles.listItem}>
                    <div className={styles.serviceIcon}>{x.icon}</div>
                    <div>
                      <div className={styles.listTitle}>{x.title}</div>
                      <div className={styles.listDesc}>{x.desc}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className={styles.panel}>
              <div className={styles.panelHead}>
                <div>
                  <p className={styles.sectionTag}>Upcoming</p>
                  <h2>Charging Sessions</h2>
                </div>
              </div>

              <div className={styles.orderList}>
                {upcoming.map((o) => (
                  <div key={o.title + o.meta} className={styles.orderItem}>
                    <div className={styles.orderLeft}>
                      <div className={styles.orderTitle}>{o.title}</div>
                      <div className={styles.orderMeta}>{o.meta}</div>
                    </div>

                    <span
                      className={
                        o.status === "Confirmed"
                          ? styles.statusConfirmed
                          : styles.statusPending
                      }
                    >
                      {o.status}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <section className={styles.bottomCards}>
            <div className={styles.tipCard}>
              <div className={styles.tipIcon}>⚡</div>
              <div>
                <h3>Improve Station Usage</h3>
                <p>
                  Keep chargers available, show live status, and provide fast access
                  to attract more EV users to your station.
                </p>
              </div>
            </div>

            <div className={styles.tipCard}>
              <div className={styles.tipIcon}>📍</div>
              <div>
                <h3>Stay Discoverable</h3>
                <p>
                  Accurate location, charger types, and updated timings help users
                  find and trust your charging station.
                </p>
              </div>
            </div>

            <div className={styles.tipCard}>
              <div className={styles.tipIcon}>🚀</div>
              <div>
                <h3>Grow Your Revenue</h3>
                <p>
                  Offer reliable service, minimize waiting time, and keep pricing
                  transparent to boost charging bookings.
                </p>
              </div>
            </div>
          </section>
        </div>
      </div>
    </>
  );
};

export default StationHomePage;