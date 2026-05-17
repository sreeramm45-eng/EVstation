import React, { useEffect, useState } from "react";
import style from "./User_Register.module.css";
import axios from "axios";
const User_Register = () => {
  /* ===== FORM DATA ===== */
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [contact, setContact] = useState("");
  const [address, setAddress] = useState("");
  const [dob, setDob] = useState("");
  const [photo, setPhoto] = useState(null);

  /* ===== DROPDOWN DATA ===== */
  const [districtList, setDistrictList] = useState([]);
  const [placeList, setPlaceList] = useState([]);

  /* ===== SELECTED VALUES ===== */
  const [districtId, setDistrictId] = useState("");
  const [placeId, setPlaceId] = useState("");

  /* ===== LOAD DISTRICTS ON PAGE LOAD ===== */
  useEffect(() => {
    axios
      .get("http://127.0.0.1:8000/District/")
      .then((response) => {
        setDistrictList(response.data.data);
      })
      .catch((error) => {
        console.log("Error loading districts", error);
      });
  }, []);

  /* ===== LOAD PLACES WHEN DISTRICT CHANGES ===== */
  useEffect(() => {
    if (!districtId) return;

    axios
      .get(`http://127.0.0.1:8000/PlaceByDistrict/${districtId}/`)
      .then((response) => {
        setPlaceList(response.data.data);
      })
      .catch((error) => {
        console.log("Error loading places", error);
      });
  }, [districtId]);

  /* ===== SUBMIT FORM ===== */
  const handleSubmit = () => {

    if (!fullName || !email || !password || !contact || !address || !dob || !photo || !placeId) {
      alert("Please fill all fields");
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(email)) {
      alert("Please enter a valid email address.");
      return;
    }

    const contactRegex = /^[6-9][0-9]{9}$/;
    if (!contactRegex.test(contact)) {
      alert("Please enter a valid 10-digit contact number");
      return;
    }

    const today = new Date();
    const birthDate = new Date(dob);
    let age = today.getFullYear() - birthDate.getFullYear();
    const m = today.getMonth() - birthDate.getMonth();

    if (m < 0 || (m === 0 && today.getDate() < birthDate.getDate())) {
      age--;
    }

    if (age < 18) {
      alert("You must be at least 18 years old.");
      return;
    }

    const formData = new FormData();

    formData.append("user_name", fullName);
    formData.append("user_email", email);
    formData.append("user_password", password);
    formData.append("user_contact", contact);
    formData.append("user_address", address);
    formData.append("user_dob", dob);
    formData.append("user_photo", photo);
    formData.append("place", placeId);

    axios
      .post("http://127.0.0.1:8000/UserRegister/", formData)
      .then((response) => {
        alert(response.data.message);
        setFullName("");
        setEmail("");
        setPassword("");
        setContact("");
        setAddress("");
        setDob("");
        setPhoto(null);
        setDistrictId("");
        setPlaceId("");
      })
      .catch((error) => {
        console.log("Registration error", error);
      });
  };

  const today = new Date();
  const maxDate = new Date(today.getFullYear() - 18, today.getMonth(), today.getDate())
    .toISOString()
    .split("T")[0];

  return (
    <div className={style.page}>
      <div className={style.card}>
        <h2 className={style.title}>User Registration</h2>

        {/* Name */}
        <div className={style.field}>
          <label>Name</label>
          <input
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
          />
        </div>

        {/* Email */}
        <div className={style.field}>
          <label>Email</label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>

        {/* Password */}
        <div className={style.field}>
          <label>Password</label>
          <input
            type="text"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>

        {/* Contact */}
        <div className={style.field}>
          <label>Contact</label>
          <input value={contact} onChange={(e) => setContact(e.target.value)} />
        </div>

        {/* Address */}
        <div className={style.field}>
          <label>Address</label>
          <input value={address} onChange={(e) => setAddress(e.target.value)} />
        </div>

        {/* DOB */}
        <div className={style.field}>
          <label>Date of Birth</label>
          <input
            type="date"
            value={dob}
            onChange={e => setDob(e.target.value)}
            max={maxDate}  // only max is needed
          />
        </div>

        {/* District */}
        <div className={style.field}>
          <label>District</label>
          <select
            value={districtId}
            onChange={(e) => {
              const selected = e.target.value;
              setDistrictId(selected);
              setPlaceId("");
              setPlaceList([]);
            }}
          >
            <option value="">Select district</option>
            {districtList.map((d) => (
              <option key={d.id} value={d.id}>
                {d.district_name}
              </option>
            ))}
          </select>
        </div>

        {/* Place */}
        <div className={style.field}>
          <label>Place</label>
          <select
            value={placeId}
            onChange={(e) => setPlaceId(e.target.value)}
            disabled={!districtId}
          >
            <option value="">Select place</option>
            {placeList.map((p) => (
              <option key={p.id} value={p.id}>
                {p.place_name}
              </option>
            ))}
          </select>
        </div>

        {/* Photo */}
        <div className={style.field}>
          <label>Photo</label>
          <input type="file" onChange={(e) => setPhoto(e.target.files[0])} />
        </div>

        <button className={style.button} onClick={handleSubmit}>
          Register
        </button>
      </div>
    </div>
  );
};

export default User_Register;
