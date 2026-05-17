import React, { useEffect, useState } from "react";
import style from "./ApprovedChargerList.module.css";
import axios from "axios";
import StationNavbar from "../../components/StationNavbar/StationNavbar";

const ApprovedChargerList = () => {
  const [chargers, setChargers] = useState([]);

  const loadApprovedChargers = () => {
    axios
      .get("http://127.0.0.1:8000/ApprovedChargerList/")
      .then((response) => {
        setChargers(response.data.chargerDataList || []);
      })
      .catch((error) => {
        console.error("Error loading approved chargers:", error);
      });
  };

  useEffect(() => {
    loadApprovedChargers();
  }, []);

  return (
    <div className={style.page}>
      <StationNavbar />
      <div className={style.card}>
        <div className={style.top}>
          <div>
            <p className={style.tag}>EV STATION</p>
            <h2 className={style.title}>Approved Charger List</h2>
          </div>
        </div>

        <div className={style.tableWrap}>
          <div className={style.tableResponsive}>
            <table className={style.listTable}>
              <thead>
                <tr>
                  <th>SL NO</th>
                  <th>Station Name</th>
                  <th>Photo</th>
                  <th>Email</th>
                  <th>Contact</th>
                  <th>Address</th>
                  <th>Category</th>
                  <th>Subcategory</th>
                  <th>Power Output</th>
                  <th>Price / kWh</th>
                  <th>Status</th>
                  <th>Joined On</th>
                </tr>
              </thead>

              <tbody>
                {chargers.length > 0 ? (
                  chargers.map((c, index) => (
                    <tr key={c.id}>
                      <td>{index + 1}</td>
                      <td>{c.station__station_name}</td>
                      <td>
                        <img
                          src={`http://127.0.0.1:8000/${c.station__station_photo}`}
                          alt={c.station__station_name}
                          className={style.stationImage}
                          onError={(e) => {
                            e.target.src =
                              "https://via.placeholder.com/70x70?text=No+Image";
                          }}
                        />
                      </td>
                      <td>{c.station__station_email}</td>
                      <td>{c.station__station_contact}</td>
                      <td>{c.station__station_address}</td>
                      <td>{c.subcategory__category__category_name}</td>
                      <td>{c.subcategory__sub_category_name}</td>
                      <td>{c.power_output_kw} kW</td>
                      <td>₹ {c.price_per_kwh}</td>
                      <td>
                        <span className={style.approvedBadge}>
                          {c.charger_status}
                        </span>
                      </td>
                      <td>{c.station__station_doj}</td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="12" className={style.emptyRow}>
                      No approved chargers found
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

export default ApprovedChargerList;