import React, { useEffect, useState } from "react";
import Navbar from "../../components/Navbar";
import Sidebar from "../../components/Sidebar";
import style from "./Place.module.css";
import axios from "axios";

const Place = () => {
  const [districtList, setDistrictList] = useState([]);
  const [placeName, setPlaceName] = useState('');
  const [districtId, setDistrictId] = useState('');
  const [placeList, setPlaceList] = useState([]);

  const [editId, setEditId] = useState(null);   
  const [editName, setEditName] = useState('');     
  const [editDist, setEditDist] = useState(''); 
;

  const loadDistrict = () => {
    axios.get("http://127.0.0.1:8000/District/")
      .then((response) => {
        setDistrictList(response.data.data);
      })
      .catch((error) => {
        console.error("Error loading data:", error);
      });
  };


  const loadPlace = () => {
    axios.get("http://127.0.0.1:8000/Place/")
      .then((response) => {
        setPlaceList(response.data.data);
      })
      .catch((error) => {
        console.error("Error loading data:", error);
      });
  };

  useEffect(() => {
    loadDistrict();
    loadPlace();
  }, []);

  const handleSave = () => {
    if (editId) {
    const data = { 
        place_name : editName,
        district_id : editDist
    };
    axios.put(`http://127.0.0.1:8000/EditPlace/${editId}/`, data)
        .then((response) => {
          alert(response.data.message);
          setEditId(null);
          setEditName("");
          setEditDist("");
          loadPlace();
        })
        .catch((error) => {
          console.error("Error updating data:", error);
        });
    }
    else{
    const data = { 
        place_name : placeName,
        district_id : districtId
    };
    axios.post("http://127.0.0.1:8000/Place/", data)
    .then((response) => {
          alert(response.data.message);
          setPlaceName("");
          setDistrictId("");
          loadPlace();
        })
        .catch((error) => {
          console.error("Error saving data:", error);
        });
    }
  };

  /* ---------- edit helpers ---------- */
    const handleEdit = (p) => {
        setEditId(p.id);
        setEditName(p.place_name); 
        setEditDist(p.district_id);
    };


const handleDelete = (id) => {
    axios.delete(`http://127.0.0.1:8000/DeletePlace/${id}/`)
    .then((response) => {
          alert(response.data.message);
          loadPlace();
        })
        .catch((error) => {
          console.error("Error deleting data:", error);
        });
    }

  return (
    <div>
      <Navbar />
      <Sidebar />

      <div className={style.container}>
        <h2 className={style.title}>{editId ? 'Edit place' : 'Add new place'}</h2>

        {/* Input card like District page */}
        <table className={style.table}>
          <tbody>
            <tr>
              <td className={style.formCell}>
                <select
                  value={editId ? editDist : districtId}
                  onChange={(e) => editId ? setEditDist(e.target.value) : setDistrictId(e.target.value)}
                  className={style.select}
                >
                  <option value="">Select District</option>
                  {districtList.map((d) => (
                    <option key={d.id} value={d.id}>
                      {d.district_name}
                    </option>
                  ))}
                </select>

                <input
                  placeholder="Enter place"
                  value={editId ? editName : placeName}
                  onChange={(e) => editId ? setEditName(e.target.value) : setPlaceName(e.target.value)}
                  className={style.input}
                />
              </td>

              <td className={style.btnCell}>
                <button onClick={handleSave} className={style.button}>
                  {editId ? 'Update' : 'Save'}
                </button>
              </td>
            </tr>
          </tbody>
        </table>

        <h2 className={style.listTitle}>Place List</h2>

        {/* List table like District page */}
        <div className={style.listWrapper}>
          <div className={style.tableResponsive}>
            <table className={style.listTable}>
              <thead>
                <tr>
                  <th>SL NO</th>
                  <th>District</th>
                  <th>Place</th>
                  <th>Action</th>
                </tr>
              </thead>

              <tbody>
                {placeList.map((p, index) => (
                <tr key={p.id}>
                    <td>{index + 1}</td>
                    <td>{p.district_name}</td>
                    <td>{p.place_name}</td>
                    <td>
                      <div className={style.actionCell}>
                        <button className={style.editBtn} onClick={() => handleEdit(p)} >Edit</button>
                        <button className={style.deleteBtn} onClick={() => handleDelete(p.id)}>Delete</button>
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

export default Place;
