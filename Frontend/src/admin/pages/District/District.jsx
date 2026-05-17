import React, { useEffect, useState } from "react";
import Navbar from "../../components/Navbar";
import Sidebar from "../../components/Sidebar";
import style from "./District.module.css";
import axios from "axios";
const District = () => {
  const [district, setDistrict] = useState("");
  const [districtList, setDistrictList] = useState([]);

  const [editId, setEditid] = useState(null);
  const [editName, setEditName] = useState("");

  const handleSave = () => {
    if (editId) {
      const data = { name: editName };
      axios.put(`http://127.0.0.1:8000/EditDistrict/${editId}/`, data)
        .then((response) => {
          alert(response.data.message);
          loadDistrict();
          setEditid(null);
          setDistrict("");
        })
        .catch((error) => {
          console.error("Error updating data:", error);
        });
    } else {
      const data = { name: district };
      axios.post("http://127.0.0.1:8000/District/", data)
        .then((response) => {
          alert(response.data.message);
          loadDistrict();
          setDistrict("");
        })
        .catch((error) => {
          console.error("Error saving data:", error);
        });
    }
  };

  const loadDistrict = () => {
    axios.get("http://127.0.0.1:8000/District/")
      .then((response) => {
        setDistrictList(response.data.data);
      })
      .catch((error) => {
        console.error("Error loading data:", error);
      });
  };
  useEffect(() => loadDistrict(), []);

  const handleDelete = (id) => {
    axios.delete(`http://127.0.0.1:8000/DeleteDistrict/${id}/`)
      .then((response) => {
        setDistrictList(response.data.data);
        alert(response.data.message);
        loadDistrict();
      })
      .catch((error) => {
        console.error("Error deleting data:", error);
      });
  };

  const handleEdit = (d) => {
    setEditid(d.id);
    setEditName(d.district_name);
  };

  return (
    <div>
      <Navbar />
      <Sidebar />

      <div className={style.container}>
        <h2 className={style.title}>District</h2>

        <table className={style.table}>
          <tbody>
            <tr>
              <td>
                {editId ? (
                  <input
                    placeholder="Edit district"
                    value={editName}
                    onChange={(e) => setEditName(e.target.value)}
                    className={style.input}
                  />
                ) : (
                  <input
                    placeholder="Enter district"
                    value={district}
                    onChange={(e) => setDistrict(e.target.value)}
                    className={style.input}
                  />
                )}
              </td>
              <td>
                <button onClick={handleSave} className={style.button}>
                  {editId ? "Update" : "Save"}
                </button>
              </td>
            </tr>
          </tbody>
        </table>

        <h2 className={style.listTitle}>District List</h2>

        <div className={style.listWrapper}>
          <div className={style.tableResponsive}>
            <table className={style.listTable}>
              <thead>
                <tr>
                  <th>SL NO</th>
                  <th>District</th>
                  <th>Action</th>
                </tr>
              </thead>

              <tbody>
                {districtList.map((d, index) => (
                  <tr key={d.id}>
                    <td>{index + 1}</td>
                    <td>{d.district_name}</td>
                    <td>
                      <div className={style.actionCell}>
                        <button
                          className={style.editBtn}
                          onClick={() => handleEdit(d)}
                        >
                          Edit
                        </button>
                        <button
                          className={style.deleteBtn}
                          onClick={() => handleDelete(d.id)}
                        >
                          Delete
                        </button>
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

export default District;
