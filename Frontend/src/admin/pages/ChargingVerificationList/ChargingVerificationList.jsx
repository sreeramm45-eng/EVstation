import React, { useEffect, useState } from "react";
import style from "./ChargingVerificationList.module.css";
import Navbar from "../../components/Navbar";
import Sidebar from "../../components/Sidebar";
import axios from "axios";

const ChargingVerificationList = () => {
  const [chargers, setChargers] = useState([]);

  const loadChargers = () => {
    axios
      .get("http://127.0.0.1:8000/ChargerList/")
      .then((response) => {
        setChargers(response.data.chargerDataList || []);
      })
      .catch((error) => {
        console.error("Error loading data:", error);
      });
  };

  useEffect(() => {
    loadChargers();
  }, []);

  const handleApprove = (id) => {
    axios
      .put(`http://127.0.0.1:8000/ChargerApprove/${id}/`)
      .then((res) => {
        alert(res.data.message);
        loadChargers();
      })
      .catch((error) => {
        console.error("Error approving data:", error);
      });
  };

  const handlerReject = (id) => {
    axios
      .put(`http://127.0.0.1:8000/ChargerReject/${id}/`)
      .then((res) => {
        alert(res.data.message);
        loadChargers();
      })
      .catch((error) => {
        console.error("Error rejecting data:", error);
      });
  };

  const getStatusClass = (status) => {
    if (status === "Pending") return style.pending;
    if (status === "Approved") return style.approved;
    if (status === "Rejected") return style.rejected;
    return "";
  };

  return (
    <div>
      <Navbar />
      <Sidebar />

      <div className={style.container}>
        <h2 className={style.title}>Charging Verification List</h2>

        <div className={style.listWrapper}>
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
                  <th>Action</th>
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
                        <span className={getStatusClass(c.charger_status)}>
                          {c.charger_status}
                        </span>
                      </td>

                      <td>{c.station__station_doj}</td>

                      <td>
                        <div className={style.actionCell}>
                          {c.charger_status === "Pending" && (
                            <>
                              <button
                                className={style.editBtn}
                                onClick={() => handleApprove(c.id)}
                              >
                                Approve
                              </button>

                              <button
                                className={style.deleteBtn}
                                onClick={() => handlerReject(c.id)}
                              >
                                Reject
                              </button>
                            </>
                          )}

                          {c.charger_status === "Approved" && (
                            <button
                              className={style.deleteBtn}
                              onClick={() => handlerReject(c.id)}
                            >
                              Reject
                            </button>
                          )}

                          {c.charger_status === "Rejected" && (
                            <button
                              className={style.editBtn}
                              onClick={() => handleApprove(c.id)}
                            >
                              Approve
                            </button>
                          )}
                        </div>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="13" className={style.emptyRow}>
                      No chargers found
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

export default ChargingVerificationList;