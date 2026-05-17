import React, { useEffect, useState } from "react";
import style from "./StationVerificationList.module.css";
import Navbar from "../../components/Navbar";
import Sidebar from "../../components/Sidebar";
import axios from "axios";

const StationVerificationList = () => {
  const [stations, setStations] = useState([]);

  // 🔹 Load Bystanders
  const loadStations = () => {
    axios
      .get("http://127.0.0.1:8000/StationList/")
      .then((response) => {
        setStations(response.data.stationListData);
      })
      .catch((error) => {
        console.error("Error loading data:", error);
      });
  };
  useEffect(() => loadStations(), []);

  // 🔹 Approve Function
  const handleApprove = (id) => {
    axios
      .put(`http://127.0.0.1:8000/StationApprove/${id}/`)
      .then((res) => {
        alert(res.data.message);
        loadStations();
      })
      .catch((error) => {
        console.error("Error loading data:", error);
      });
  };

  // 🔹 Approve Function
  const handleReject = (id) => {
    axios
      .put(`http://127.0.0.1:8000/StationReject/${id}/`)
      .then((res) => {
        alert(res.data.message);
        loadStations();
      })
      .catch((error) => {
        console.error("Error loading data:", error);
      });
  };

  // 🔹 Status Badge Styling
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
        <h2 className={style.title}>Station Verification</h2>

        <div className={style.listWrapper}>
          <div className={style.tableResponsive}>
            <table className={style.listTable}>
              <thead>
                <tr>
                  <th>SL NO</th>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Contact</th>
                  <th>Address</th>
                  <th>District</th>
                  <th>Place</th>
                  <th>Status</th>
                  <th>Joined On</th>
                  <th>Action</th>
                </tr>
              </thead>

              <tbody>
                {stations.map((s, index) => (
                  <tr key={s.id}>
                    <td>{index + 1}</td>
                    <td>{s.station_name}</td>
                    <td>{s.station_email}</td>
                    <td>{s.station_contact}</td>
                    <td>{s.station_address}</td>
                    <td>{s.place__district__district_name}</td>
                    <td>{s.place__place_name}</td>
                    <td>
                      <span className={getStatusClass(s.station_status)}>
                        {s.station_status}
                      </span>
                    </td>
                    <td>{s.station_doj}</td>
                    <td>
                      <div className={style.actionCell}>
                        {/* If status is Pending */}
                        {s.station_status === "Pending" && (
                          <>
                            <button
                              className={style.editBtn}
                              onClick={() => handleApprove(s.id)}
                            >
                              Approve
                            </button>

                            <button
                              className={style.deleteBtn}
                              onClick={() => handleReject(s.id)}
                            >
                              Reject
                            </button>
                          </>
                        )}

                        {/* If status is Approved */}
                        {s.station_status === "Approved" && (
                          <button
                            className={style.deleteBtn}
                            onClick={() => handleReject(s.id)}
                          >
                            Reject
                          </button>
                        )}

                        {/* If status is Rejected */}
                        {s.station_status === "Rejected" && (
                          <button
                            className={style.editBtn}
                            onClick={() => handleApprove(s.id)}
                          >
                            Approve
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StationVerificationList;
