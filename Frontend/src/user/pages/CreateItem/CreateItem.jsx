import React, { useEffect, useState } from "react";
import styles from "./CreateItem.module.css";
import UserNavbar from "../../components/UserNavbar/UserNavbar";
import axios from "axios";
import { useParams } from "react-router";

const CreateItem = () => {
  const { cid, rid } = useParams();

  const [foodMenu, setFoodMenu] = useState([]);
  const [requestItems, setRequestItems] = useState([]);

  const [selectedFood, setSelectedFood] = useState("");
  const [quantity, setQuantity] = useState("");
  const [quantityUnit, setQuantityUnit] = useState("Plate");
  const [itemPrice, setItemPrice] = useState("");
  const [specialNote, setSpecialNote] = useState("");
  const [requestTotal, setRequestTotal] = useState(0);

  const loadFoodMenu = () => {
    axios
      .get(`http://127.0.0.1:8000/FoodMenu/${cid}/`)
      .then((response) => {
        setFoodMenu(response.data.food_menu);
      })
      .catch((error) => {
        console.error("Error loading food menu:", error);
      });
  };

  const loadRequestTotal = () => {
    axios
      .get(`http://127.0.0.1:8000/GetRequest/${rid}/`)
      .then((response) => {
        console.log(response.data.total_amount);
        setRequestTotal(response.data.total_amount);
      })
      .catch((error) => {
        console.error("Error loading request total:", error);
      });
  };

  const loadRequestItems = () => {
    axios
      .get(`http://127.0.0.1:8000/ListRequestItem/${rid}/`)
      .then((response) => {
        setRequestItems(response.data.items);

        if (response.data.items.length > 0) {
        const firstItem = response.data.items[0];
        setSelectedFood(firstItem.food_menu);
        setQuantity(firstItem.quantity);
        setItemPrice(firstItem.item_price);
        setSpecialNote(firstItem.special_note || "");
        setQuantityUnit(firstItem.quantity_unit);
      }
      })
      .catch((error) => {
        console.error("Error loading request items:", error);
      });

  }
  useEffect(() => {
    loadFoodMenu();
    loadRequestTotal();
    loadRequestItems();
  }, [cid, rid]);

  const saveItem = () => {
    const data = {
      selectedFood: selectedFood,
      quantity: quantity,
      quantityUnit: quantityUnit,
      itemPrice: itemPrice,
      specialNote: specialNote,
    };
    axios
      .post(`http://127.0.0.1:8000/CreateItem/${rid}/`, data)
      .then((response) => {
        alert(response.data.message);
        setRequestTotal(response.data.total_amount);

        // setSelectedFood("");
        // setQuantity("");
        // setQuantityUnit("Plate");
        // setItemPrice("");
        // setSpecialNote("");
        loadFoodMenu();
        loadRequestTotal();
      })
      .catch((error) => {
        console.error("Error creating item:", error);
      });
  };

  const itemTotal =
    quantity && itemPrice ? Number(quantity) * Number(itemPrice) : 0;

  return (
    <div className={styles.page}>
      <UserNavbar />
      <div className={styles.overlay}></div>

      <div className={styles.container}>
        <div className={styles.leftPanel}>
          <span className={styles.topTag}>Request Item</span>
          <h1 className={styles.title}>Add Food Items</h1>
          <p className={styles.subTitle}>
            Select food items, quantity, unit, price, and special notes for your
            catering request.
          </p>

          <div className={styles.infoCard}>
            <div className={styles.infoIcon}>🍽️</div>
            <div>
              <h3 className={styles.infoTitle}>Item Details</h3>
              <p className={styles.infoText}>
                Add one or more food items with quantity and notes before
                sending the request.
              </p>
            </div>
          </div>
        </div>

        <div className={styles.formCard}>
          <h2 className={styles.formTitle}>Create Item</h2>

          <div className={styles.itemCard}>
            <div className={styles.itemHeader}>
              <h3 className={styles.itemTitle}>Food Item</h3>
              {/* <button className={styles.removeBtn}>Remove</button> */}
            </div>

            <div className={styles.formGrid}>
              <div className={styles.formGroup}>
                <label className={styles.label}>Food Menu</label>
                <select
                  className={styles.input}
                  value={selectedFood}
                  onChange={(e) => setSelectedFood(e.target.value)}
                >
                  <option>Select food item</option>
                  {foodMenu.map((menu) => (
                    <option key={menu.id} value={menu.id}>
                      {menu.menu_name} - ₹{menu.price}
                    </option>
                  ))}
                </select>
              </div>

              <div className={styles.formGroup}>
                <label className={styles.label}>Quantity</label>
                <input
                  type="number"
                  className={styles.input}
                  placeholder="Enter quantity"
                  value={quantity}
                  onChange={(e) => setQuantity(e.target.value)}
                />
              </div>

              <div className={styles.formGroup}>
                <label className={styles.label}>Quantity Unit</label>
                <select
                  className={styles.input}
                  value={quantityUnit}
                  onChange={(e) => setQuantityUnit(e.target.value)}
                >
                  <option>Plate</option>
                  <option>Kg</option>
                  <option>Nos</option>
                </select>
              </div>

              <div className={styles.formGroup}>
                <label className={styles.label}>Item Price</label>
                <input
                  type="text"
                  className={styles.input}
                  placeholder="Enter item price"
                  value={itemPrice}
                  onChange={(e) => setItemPrice(e.target.value)}
                />
              </div>

              <div className={`${styles.formGroup} ${styles.fullWidth}`}>
                <label className={styles.label}>Special Note</label>
                <textarea
                  className={styles.textarea}
                  placeholder="Enter special note for this item"
                  value={specialNote}
                  onChange={(e) => setSpecialNote(e.target.value)}
                ></textarea>
              </div>
            </div>
          </div>

          <div className={styles.bottomBar}>
            <button className={styles.addBtn}>Price Summary</button>
          </div>

          <div className={styles.summaryCard}>
            <div className={styles.summaryRow}>
              <span>Selected Quantity</span>
              <strong>{quantity || "-"}</strong>
            </div>

            <div className={styles.summaryRow}>
              <span>Item Price</span>
              <strong>{itemPrice ? `₹ ${itemPrice}` : "-"}</strong>
            </div>

            <div className={styles.summaryRow}>
              <span>Current Item Total</span>
              <strong>₹ {itemTotal.toFixed(2)}</strong>
            </div>

            <div className={styles.summaryRow}>
              <span>Request Total</span>
              <strong>₹ {Number(requestTotal).toFixed(2)}</strong>
            </div>
          </div>

          <div className={styles.actions}>
            <button className={styles.secondaryBtn}>Cancel</button>
            <button className={styles.primaryBtn} onClick={saveItem}>
              Save Items
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CreateItem;
