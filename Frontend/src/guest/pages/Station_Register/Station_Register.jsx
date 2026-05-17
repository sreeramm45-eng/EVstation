import React, { useEffect, useState } from "react";
import style from "./Station_Register.module.css";
import axios from "axios";

const Station_Register = () => {
  /* ===== FORM DATA ===== */
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [contact, setContact] = useState("");
  const [address, setAddress] = useState("");
  const [password, setPassword] = useState("");
  const [photo, setPhoto] = useState(null);
  const [proof, setProof] = useState(null);

  /* ===== DROPDOWN DATA ===== */
  const [districtList, setDistrictList] = useState([]);
  const [placeList, setPlaceList] = useState([]);

  /* ===== SELECTED VALUES ===== */
  const [districtId, setDistrictId] = useState("");
  const [placeId, setPlaceId] = useState("");

  const [latitude, setLatitude] = useState("");
  const [longitude, setLongitude] = useState("");

  /* ===== LOAD DISTRICTS ===== */
  useEffect(() => {
    axios
      .get("http://127.0.0.1:8000/District/")
      .then((res) => setDistrictList(res.data.data))
      .catch((err) => console.log(err));
  }, []);

  /* ===== LOAD PLACES BY DISTRICT ===== */
  useEffect(() => {
    if (!districtId) {
      setPlaceList([]);
      setPlaceId("");
      return;
    }

    axios
      .get(`http://127.0.0.1:8000/PlaceByDistrict/${districtId}/`)
      .then((res) => setPlaceList(res.data.data))
      .catch((err) => console.log(err));
  }, [districtId]);

  useEffect(() => {
    navigator.geolocation.getCurrentPosition(
      (position) => {
        setLatitude(position.coords.latitude);
        setLongitude(position.coords.longitude);
      },
      (error) => {
        console.log(error);
      },
    );
  }, []);

  /* ===== SUBMIT ===== */
  const handleSubmit = () => {

    if (name === "" || email === "" || contact === "" || address === "" || password === "" || !photo || !proof || !districtId || !placeId) {
      alert("Please fill all fields and upload required files");
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(email)) {
      alert("Please enter a valid email address.");
      return;
    }

    const contactRegex = /^[6-9][0-9]{9}$/;
    if (!contactRegex.test(contact)) {
      alert("Please enter a valid 10-digit contact number and starting with 6,7,8 and 9");
      return;
    }

    const formData = new FormData();

    formData.append("station_name", name);
    formData.append("station_email", email);
    formData.append("station_contact", contact);
    formData.append("station_address", address);
    formData.append("station_password", password);
    formData.append("station_photo", photo);
    formData.append("station_proof", proof);
    formData.append("place", placeId);

    formData.append("latitude", latitude);
    formData.append("longitude", longitude);

    axios
      .post("http://127.0.0.1:8000/StationRegister/", formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      })
      .then((res) => {
        alert(res.data.message);
        setName("");
        setEmail("");
        setContact("");
        setAddress("");
        setPassword("");
        setPhoto(null);
        setProof(null);
        setDistrictId("");
        setPlaceId("");
      })
      .catch((err) => console.log("Registration error", err));
  };

  return (
    <div className={style.page}>
      <div className={style.card}>
        <h2 className={style.title}>EV Station Registration</h2>

        <div className={style.field}>
          <label>Name</label>
          <input value={name} onChange={(e) => setName(e.target.value)} />
        </div>

        <div className={style.field}>
          <label>Email</label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>

        <div className={style.field}>
          <label>Contact</label>
          <input value={contact} onChange={(e) => setContact(e.target.value)} />
        </div>

        <div className={style.field}>
          <label>Address</label>
          <input value={address} onChange={(e) => setAddress(e.target.value)} />
        </div>

        <div className={style.field}>
          <label>Detected Location</label>
          <input value={`${latitude}, ${longitude}`} readOnly />
        </div>

        <div className={style.field}>
          <label>Password</label>
          <input
            type="text"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>

        <div className={style.field}>
          <label>District</label>
          <select
            value={districtId}
            onChange={(e) => setDistrictId(e.target.value)}
          >
            <option value="">Select district</option>
            {districtList.map((d) => (
              <option key={d.id} value={d.id}>
                {d.district_name}
              </option>
            ))}
          </select>
        </div>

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

        <div className={style.field}>
          <label>Photo</label>
          <input type="file" onChange={(e) => setPhoto(e.target.files[0])} />
        </div>

        <div className={style.field}>
          <label>Proof</label>
          <input type="file" onChange={(e) => setProof(e.target.files[0])} />
        </div>

        <button className={style.button} onClick={handleSubmit}>
          Register
        </button>
      </div>
    </div>
  );
};

export default Station_Register;
