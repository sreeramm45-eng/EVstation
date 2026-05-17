import React, { useEffect, useState } from "react";
import style from "./Category.module.css";
import Navbar from "../../components/Navbar";
import Sidebar from "../../components/Sidebar";
import axios from "axios";
const Category = () => {
  const [category, setCategory] = useState("");
  const [categoryList, setCategoryList] = useState([]);

  const [editId, setEditid] = useState(null);
  const [editName, setEditName] = useState("");

  const handleSave = () => {
    if (editId) {
      const data = { category: editName };
      axios
        .put(`http://127.0.0.1:8000/EditCategory/${editId}/`, data)
        .then((response) => {
          alert(response.data.message);
          loadCategory();
          setEditid(null);
          setCategory("");
        })
        .catch((error) => {
          console.error("Error updating data:", error);
        });
    } else {
      const data = { category: category };
      axios
        .post("http://127.0.0.1:8000/Category/", data)
        .then((response) => {
          alert(response.data.message);
          setCategory("");
          loadCategory();
        })
        .catch((error) => {
          console.error("Error saving data:", error);
        });
    }
  };

  const loadCategory = () => {
    axios
      .get("http://127.0.0.1:8000/Category/")
      .then((response) => {
        setCategoryList(response.data.categoryData);
      })
      .catch((error) => {
        console.error("Error loading data:", error);
      });
  };
  useEffect(() => loadCategory(), []);

  const handleDelete = (id) => {
    axios
      .delete(`http://127.0.0.1:8000/DeleteCategory/${id}/`)
      .then((response) => {
        setCategoryList(response.data.categoryData);
        alert(response.data.message);
        loadCategory();
      })
      .catch((error) => {
        console.error("Error deleting data:", error);
      });
  };

  const handleEdit = (c) => {
    setEditid(c.id);
    setEditName(c.category_name);
  };

  return (
    <div>
      <Navbar />
      <Sidebar />

      <div className={style.container}>
        <h2 className={style.title}>Category</h2>

        <table className={style.table}>
          <tbody>
            <tr>
              <td>
                {editId ? (
                  <input
                    placeholder="Enter category"
                    className={style.input}
                    value={editName}
                    onChange={(e) => setEditName(e.target.value)}
                  />
                ) : (
                  <input
                    placeholder="Enter category"
                    className={style.input}
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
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

        <h2 className={style.listTitle}>Category List</h2>

        <div className={style.listWrapper}>
          <div className={style.tableResponsive}>
            <table className={style.listTable}>
              <thead>
                <tr>
                  <th>SL NO</th>
                  <th>Category</th>
                  <th>Action</th>
                </tr>
              </thead>

              <tbody>
                {categoryList.map((c, index) => (
                  <tr key={c.id}>
                    <td>{index + 1}</td>
                    <td>{c.category_name}</td>
                    <td>
                      <div className={style.actionCell}>
                        <button
                          className={style.editBtn}
                          onClick={() => handleEdit(c)}
                        >
                          Edit
                        </button>
                        <button
                          className={style.deleteBtn}
                          onClick={() => handleDelete(c.id)}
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

export default Category;
