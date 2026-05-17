import React, { useEffect, useState } from "react";
import axios from "axios";
import styles from "./BystanderViewRequest.module.css";
import BystanderNavbar from "../../components/BystanderNavbar/BystanderNavbar";
const BystanderViewRequest = () => {
  const [requestsList, setRequestsList] = useState([]);
  const [remarks, setRemarks] = useState({});

  const bId = sessionStorage.getItem("bId");

  // ================= FETCH REQUESTS =================
  const fetchRequests = () => {
    axios
      .get(`http://127.0.0.1:8000/BystanderRequestsList/${bId}/`)
      .then((res) => {
        console.log(res.data.data);
        setRequestsList(res.data.data);
      })
      .catch((error) => {
        console.error("Error loading data:", error);
      });
  };

  useEffect(() => {
    fetchRequests();
  }, []);

  // ================= HANDLE REMARK =================
  const handleRemarkChange = (id, value) => {
    setRemarks({
      ...remarks,
      [id]: value,
    });
  };

  // ================= ACCEPT =================
  const handleAccept = (rid) => {
    axios
      .put(`http://127.0.0.1:8000/AcceptRequest/${rid}/`, {
        remark: remarks[rid] || "",
      })
      .then((res) => {
        alert(res.data.message);
        fetchRequests();
      });
  };

  // ================= REJECT =================
  const handleReject = (rid) => {
    axios
      .put(`http://127.0.0.1:8000/RejectRequest/${rid}/`, {
        remark: remarks[rid] || "",
      })
      .then((res) => {
        alert(res.data.message);
        fetchRequests();
      });
  };


// ================= COMPLETE =================
const handleComplete = (rid) => {
  axios
    .put(`http://127.0.0.1:8000/CompleteRequest/${rid}/`)
    .then((res) => {
      alert(res.data.message);
      fetchRequests();
    });
};

  // ================= STATUS CLASS =================
  const getStatusClass = (status) => {
    if (status === "Accepted") return styles.accepted;
    if (status === "Rejected") return styles.rejected;
    return styles.pending;
  };

  return (
    <div className={styles.page}>
      <BystanderNavbar />
      <h3>Bystander Requests</h3>

      <div className={styles.listContainer}>
        <table>
          <thead>
            <tr>
              <th>SLNO</th>
              <th>User</th>
              <th>Username</th>
              <th>Department</th>
              <th>Category</th>
              <th>SubCategory</th>
              <th>Record Title</th>
              <th>Description</th>
              <th>Date</th>
              <th>Treatment</th>
              <th>Document</th>
              <th>Status</th>
              <th>Remark</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {requestsList.length > 0 ? (
              requestsList.map((req, index) => {
                const isAccepted = req.request_status === "Accepted";
                const isRejected = req.request_status === "Rejected";
                const isCompleted = req.request_status === "Completed";

                return (
                  <tr key={req.id}>
                    <td>{index + 1}</td>

                    {/* USER PHOTO */}
                    <td>
                      <img
                        src={`http://127.0.0.1:8000/${req.user_photo}`}
                        alt=""
                        className={styles.userImg}
                      />
                    </td>

                    <td>{req.user_name}</td>
                    <td>{req.dept_name}</td>
                    <td>{req.category_name}</td>
                    <td>{req.sub_category_name}</td>

                    <td>{req.record_title}</td>
                    <td>{req.record_description}</td>
                    <td>{req.diagnosis_date}</td>
                    <td>{req.treatment_text}</td>

                    {/* DOCUMENT */}
                    <td>
                      <a
                        href={`http://127.0.0.1:8000/${req.record_documents}`}
                        target="_blank"
                        rel="noreferrer"
                        className={styles.docLink}
                      >
                        View
                      </a>
                    </td>

                    {/* STATUS */}
                    <td>
                      <span
                        className={`${styles.status} ${getStatusClass(
                          req.request_status,
                        )}`}
                      >
                        {req.request_status}
                      </span>
                    </td>

                    {/* REMARK */}
                    <td>
                      <input
                        type="text"
                        placeholder="Remark"
                        className={styles.remarkInput}
                        disabled={isCompleted}
                        value={remarks[req.id] || ""}
                        onChange={(e) =>
                          handleRemarkChange(req.id, e.target.value)
                        }
                      />
                    </td>

                    {/* ACTION */}
                    <td>
                      <button
                        className={`${styles.btn} ${styles.acceptBtn}`}
                        disabled={isAccepted || isCompleted}
                        onClick={() => handleAccept(req.id)}
                      >
                        Accept
                      </button>

                      <button
                        className={`${styles.btn} ${styles.rejectBtn}`}
                        disabled={isRejected || isCompleted}
                        onClick={() => handleReject(req.id)}
                      >
                        Reject
                      </button>

                      {/* ✅ COMPLETE BUTTON */}
                      {isAccepted && !isCompleted && (
                        <button
                          className={`${styles.btn} ${styles.completeBtn}`}
                          onClick={() => handleComplete(req.id)}
                        >
                          Complete ✅
                        </button>
                      )}
                    </td>
                  </tr>
                );
              })
            ) : (
              <tr>
                <td colSpan="14">No Requests Found</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default BystanderViewRequest;
