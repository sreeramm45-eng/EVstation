import React, { useEffect, useState } from "react";
import Navbar from "../../components/Navbar";
import Sidebar from "../../components/Sidebar";
import style from "./SubCategory.module.css";
import axios from "axios";

const SubCategory = () => {
  const [categoryList, setCategoryList] = useState([]);
  const [subcategoryName, setSubCategoryName] = useState('');
  const [categoryId, setCategoryId] = useState('');
  const [subcategoryList, setSubCategoryList] = useState([]);

  const [editId, setEditId] = useState(null);   
  const [editName, setEditName] = useState('');     
  const [editSub, setEditSub] = useState(''); 
;

  const loadCategory = () => {
    axios.get("http://127.0.0.1:8000/Category/")
      .then((response) => {
        setCategoryList(response.data.categoryData);
      })
      .catch((error) => {
        console.error("Error loading data:", error);
      });
  };


  const loadSubCategory = () => {
    axios.get("http://127.0.0.1:8000/SubCategory/")
      .then((response) => {
        setSubCategoryList(response.data.data);
      })
      .catch((error) => {
        console.error("Error loading data:", error);
      });
  };

  useEffect(() => {
    loadCategory();
    loadSubCategory();
  }, []);

  const handleSave = () => {
    if (editId) {
    const data = { 
        subcategory_name : editName,
        category_id : editSub
    };
    axios.put(`http://127.0.0.1:8000/EditSubCategory/${editId}/`, data)
        .then((response) => {
          alert(response.data.message);
          setEditId(null);
          setEditName("");
          setEditSub("");
          loadSubCategory();
        })
        .catch((error) => {
          console.error("Error updating data:", error);
        });
    }
    else{
    const data = { 
        subcategory_name : subcategoryName,
        category_id : categoryId
    };
    axios.post("http://127.0.0.1:8000/SubCategory/", data)
    .then((response) => {
          alert(response.data.message);
          setSubCategoryName("");
          setCategoryId("");
          loadSubCategory();
        })
        .catch((error) => {
          console.error("Error saving data:", error);
        });
    }
  };

  /* ---------- edit helpers ---------- */
    const handleEdit = (s) => {
        setEditId(s.id);
        setEditName(s.sub_category_name); 
        setEditSub(s.category_id);
    };


const handleDelete = (id) => {
    axios.delete(`http://127.0.0.1:8000/DeleteSubCategory/${id}/`)
    .then((response) => {
          alert(response.data.message);
          loadSubCategory();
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
        <h2 className={style.title}>{editId ? 'Edit subcategory' : 'Add new subcategory'}</h2>

        {/* Input card like District page */}
        <table className={style.table}>
          <tbody>
            <tr>
              <td className={style.formCell}>
                <select
                  value={editId ? editSub : categoryId}
                  onChange={(e) => editId ? setEditSub(e.target.value) : setCategoryId(e.target.value)}
                  className={style.select}
                >
                  <option value="">Select Category</option>
                  {categoryList.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.category_name}
                    </option>
                  ))}
                </select>

                <input
                  placeholder={editId ? "Edit subcategory name" : "Enter subcategory"}
                  value={editId ? editName : subcategoryName}
                  onChange={(e) => editId ? setEditName(e.target.value) : setSubCategoryName(e.target.value)}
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

        <h2 className={style.listTitle}>SubCategory List</h2>

        {/* List table like District page */}
        <div className={style.listWrapper}>
          <div className={style.tableResponsive}>
            <table className={style.listTable}>
              <thead>
                <tr>
                  <th>SL NO</th>
                  <th>Category</th>
                  <th>SubCategory</th>
                  <th>Action</th>
                </tr>
              </thead>

              <tbody>
                {subcategoryList.map((s, index) => (
                <tr key={s.id}>
                    <td>{index + 1}</td>
                    <td>{s.category_name}</td>
                    <td>{s.sub_category_name}</td>
                    <td>
                      <div className={style.actionCell}>
                        <button className={style.editBtn} onClick={() => handleEdit(s)} >Edit</button>
                        <button className={style.deleteBtn} onClick={() => handleDelete(s.id)}>Delete</button>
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

export default SubCategory;
