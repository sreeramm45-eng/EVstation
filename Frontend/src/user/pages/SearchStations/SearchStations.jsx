import React, { useEffect, useState } from "react";
import styles from "./SearchStations.module.css";
import UserNavbar from "../../components/UserNavbar/UserNavbar";
import axios from "axios";
import ChargersCard from "../../components/ChargersCard/ChargersCard";

const SearchStations = () => {
  const [district, setDistrict] = useState([]);
  const [place, setPlace] = useState([]);

  const [name, setName] = useState("");
  const [selectedDistrict, setSelectedDistrict] = useState("");
  const [selectedPlace, setSelectedPlace] = useState("");

  const [results, setResults] = useState([]);

  const [userLocation, setUserLocation] = useState(null);

  const uid = sessionStorage.getItem("uId");

  // ---------------- DISTANCE FORMULA(Haversine formula) ----------------
  const getDistance = (lat1, lon1, lat2, lon2) => {
    const R = 6371;

    const dLat = ((lat2 - lat1) * Math.PI) / 180;
    const dLon = ((lon2 - lon1) * Math.PI) / 180;

    const a =
      Math.sin(dLat / 2) * Math.sin(dLat / 2) +
      Math.cos((lat1 * Math.PI) / 180) *
        Math.cos((lat2 * Math.PI) / 180) *
        Math.sin(dLon / 2) *
        Math.sin(dLon / 2);

    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));

    return R * c;
  };

  // ---------------- ADD DISTANCE & SORT ----------------
  const addDistanceAndSort = (chargers) => {
    if (!userLocation) return chargers;

    const updated = chargers.map((station) => ({
      ...station,
      distance: getDistance(
        userLocation.lat,
        userLocation.lng,
        Number(station.station__latitude),
        Number(station.station__longitude),
      ),
    }));

    updated.sort((a, b) => a.distance - b.distance);

    return updated;
  };
  // -------- LOAD DISTRICT --------
  const loadDistrict = () => {
    axios
      .get("http://127.0.0.1:8000/District/")
      .then((response) => {
        setDistrict(response.data.data);
      })
      .catch((error) => {
        console.error("Error loading district:", error);
      });
  };

  // -------- LOAD ALL APPROVED CHARGERS --------
  const loadAllChargers = () => {
    axios
      .get(`http://127.0.0.1:8000/ApprovedChargerList/?uid=${uid}`)
      .then((response) => {
        const sorted = addDistanceAndSort(response.data.chargerDataList);
        setResults(sorted);
      })
      .catch((error) => {
        console.log("Error loading Chargers", error);
      });
  };
  // -------- LOAD PLACE BY DISTRICT --------
  const loadPlace = (districtId) => {
    if (districtId === "") {
      setPlace([]);
      setSelectedPlace("");
      return;
    }
    axios
      .get(`http://127.0.0.1:8000/PlaceByDistrict/${districtId}/`)
      .then((response) => {
        setPlace(response.data.data);
      })
      .catch((error) => {
        console.log("Error loading place", error);
      });
  };

  // -------- GET USER LOCATION --------
  const getUserLocation = () => {
    if (!navigator.geolocation) {
      console.log("Geolocation not supported");
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        const lat = position.coords.latitude;
        const lng = position.coords.longitude;

        setUserLocation({ lat, lng });

        console.log("User Location:", lat, lng);
      },
      (error) => {
        console.log("Location error", error);
      },
    );
  };

  // -------- RUN ON PAGE LOAD --------
  useEffect(() => {
    loadDistrict();
    getUserLocation();
  }, []);

  // -------- SEARCH --------
  const handleSearch = () => {
    if (name === "" && selectedDistrict === "" && selectedPlace === "") {
      alert("Please select at least one filter");
      return;
    }

    axios
      .post("http://127.0.0.1:8000/SearchStations/", {
        name: name,
        district: selectedDistrict,
        place: selectedPlace,
        uid: uid,
      })
      .then((response) => {
        const sorted = addDistanceAndSort(response.data.chargerDataList);
        setResults(sorted);
      })
      .catch((error) => {
        console.log("Search error", error);
      });
  };

  // -------- RESET --------
  const handleReset = () => {
    setName("");
    setSelectedDistrict("");
    setSelectedPlace("");
    setPlace([]);
    // loadAllChargers();
  };

  return (
    <div className={styles.page}>
      <UserNavbar />

      {/* HERO */}
      <div className={styles.hero}>
        <div className={styles.heroCard}>
          <p className={styles.kicker}>Find EV Charging Station Near You</p>
          <h1 className={styles.title}>Search EV Station</h1>
        </div>
      </div>

      {/* SEARCH SECTION */}
      <div className={styles.searchWrapper}>
        <div className={styles.searchCard}>
          <div className={styles.formGrid}>
            {/* Name */}
            <div className={`${styles.field} ${styles.fullWidth}`}>
              <label>Name</label>
              <input
                type="text"
                placeholder="Search by ev station name..."
                className={styles.input}
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </div>

            {/* District */}
            <div className={styles.field}>
              <label>District</label>
              <select
                className={styles.select}
                value={selectedDistrict}
                onChange={(e) => {
                  setSelectedDistrict(e.target.value);
                  loadPlace(e.target.value);
                }}
              >
                <option value="">All Districts</option>
                {district.map((dis) => (
                  <option key={dis.id} value={dis.id}>
                    {dis.district_name}
                  </option>
                ))}
              </select>
            </div>

            {/* Place */}
            <div className={styles.field}>
              <label>Place</label>
              <select
                className={styles.select}
                value={selectedPlace}
                onChange={(e) => setSelectedPlace(e.target.value)}
              >
                <option value="">All Places</option>
                {place.map((pl) => (
                  <option key={pl.id} value={pl.id}>
                    {pl.place_name}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className={styles.buttonWrap}>
            <button className={styles.primaryBtn} onClick={handleSearch}>
              Search
            </button>
            <button className={styles.secondaryBtn} onClick={handleReset}>
              Reset
            </button>
          </div>
        </div>

        {/* RESULT SECTION */}
        <div className={styles.stationGrid}>
          {results.length === 0 ? (
            <p>No Charging Stations Found</p>
          ) : (
            results.map((charger) => (
              <ChargersCard key={charger.id} charger={charger} />
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default SearchStations;
