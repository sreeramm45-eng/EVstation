import React, { useEffect, useState} from "react";
import styles from "./AddCharger.module.css";
import axios from "axios";
import { useNavigate } from "react-router";
import StationNavbar from "../../components/StationNavbar/StationNavbar";

const AddCharger = () => {
  const navigate = useNavigate();

  const [categoryList, setCategoryList] = useState([]);
  const [subcategoryList, setSubcategoryList] = useState([]);

  const [category, setCategory] = useState("");
  const [subcategory, setSubcategory] = useState("");

  const [powerOutput, setPowerOutput] = useState("");
  const [pricePerKwh, setPricePerKwh] = useState("");

  const stationId = sessionStorage.getItem("sId");

  const loadCategory = () => {
    axios
      .get("http://127.0.0.1:8000/Category/")
      .then((response) => {
        setCategoryList(response.data.categoryData);
      })
      .catch((error) => {
        console.error("Error loading category:", error);
      });
  }


  const loadSubcategory = (categoryId) => {
    axios
      .get(`http://127.0.0.1:8000/Sub_Category/${categoryId}/`)
      .then((response) => {
        setSubcategoryList(response.data.data);
      })
      .catch((error) => {
        console.error("Error loading subcategory:", error);
      });
  }

  useEffect(() => {
    loadCategory();
  }, []);


  const handleSubmit = () => {
    const fd = new FormData();
    fd.append("station", stationId);
    fd.append("subcategory", subcategory);
    fd.append("powerOutput", powerOutput);
    fd.append("pricePerKwh", pricePerKwh);

     axios.post("http://127.0.0.1:8000/AddCharger/", fd)
    .then((response) => {
        alert(response.data.message);
        setPowerOutput("");
        setPricePerKwh("");
        setCategory("");
        setSubcategory("");
        setSubcategoryList([]);
        navigate("/station/add_charger");
    })
    .catch((error) => {
        console.error("Error saving charger:", error);
        alert("Failed to save charger");
    });
  }

  return (
    <div className={styles.page}>
      <StationNavbar />

      <div className={styles.card}>
        {/* Header */}
        <div className={styles.header}>
          <h2>Add Charger</h2>
        </div>

        {/* Form Section */}
        <div className={styles.formGrid}>
          {/* Menu Name */}
          <div className={styles.formGroup}>
            <label>Power Output Kw</label>
            <input type="text" placeholder="Eg: 60 kW" value={powerOutput} onChange={(e) => setPowerOutput(e.target.value)} />
          </div>

          {/* Price */}
          <div className={styles.formGroup}>
            <label>Price Per Kwh</label>
            <input type="number" placeholder="Eg: 18" value={pricePerKwh} onChange={(e) => setPricePerKwh(e.target.value)} />
          </div>

          {/* Category */}
          <div className={styles.formGroup}>
            <label>Category</label>
            <select
              value={category}
              onChange={(e) => {
                const categoryId = e.target.value;
                setCategory(categoryId);
                setSubcategory("");
                if (categoryId) loadSubcategory(categoryId);
                else setSubcategoryList([]);
              }} 
            >
              <option value="">Select Category</option>
              {categoryList.map((c) => (
                <option key={c.id} value={c.id}>{c.category_name}</option>
              ))}
            </select>
          </div>

          {/* Subcategory */}
          <div className={styles.formGroup}>
            <label>Subcategory</label>
            <select value={subcategory} onChange={(e) => setSubcategory(e.target.value)}>
              <option value="">Select Subcategory</option>
              {subcategoryList.map((s) => (
                <option key={s.id} value={s.id}>{s.sub_category_name}</option>
              ))}
            </select>
          </div>

        </div>

        {/* Button */}
        <div className={styles.actions}>
          <button className={styles.primaryBtn} onClick={handleSubmit}>Save Menu</button>
        </div>
      </div>
    </div>
  );
};

export default AddCharger;