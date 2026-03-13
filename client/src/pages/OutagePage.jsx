import { Link, useNavigate } from "react-router-dom";
import { useEffect, useRef, useState } from "react";
import { MapContainer, TileLayer, Marker, Popup, useMap } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import L from "leaflet";
import "../styles/styles.css";

import markerIcon2x from "leaflet/dist/images/marker-icon-2x.png";
import markerIcon from "leaflet/dist/images/marker-icon.png";
import markerShadow from "leaflet/dist/images/marker-shadow.png";


delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: markerIcon2x,
  iconUrl: markerIcon,
  shadowUrl: markerShadow,
});


function MapFocus({ selectedOutage, markerRefs }) {
  const map = useMap();
  useEffect(() => {
    if (!selectedOutage) return;
    map.setView([selectedOutage.lat, selectedOutage.lng], 13, { animate: true });
    const marker = markerRefs.current[selectedOutage.id];
    if (marker) marker.openPopup();
  }, [selectedOutage, map, markerRefs]);
  return null;
}

export default function OutagePage() {
  const navigate = useNavigate();
  const token = localStorage.getItem("token");
  const user = JSON.parse(localStorage.getItem("user") || "null");

  const [outages, setOutages] = useState([]);
  const [lastRefresh, setLastRefresh] = useState("");
  const [error, setError] = useState("");
  const [selectedOutage, setSelectedOutage] = useState(null);
  const markerRefs = useRef({});

  const fetchOutages = async () => {
    try {
      setError("");
      const res = await fetch("http://localhost:5000/api/outage");
      if (!res.ok) throw new Error(`HTTP error! Status: ${res.status}`);
      const data = await res.json();
      setOutages(data);
      setLastRefresh(new Date().toLocaleTimeString());
    } catch (err) {
      console.error("Error fetching outages:", err);
      setError("Failed to load outage data.");
      setOutages([]);
    }
  };

  useEffect(() => {
    fetchOutages();
    const interval = setInterval(() => fetchOutages(), 15000);
    return () => clearInterval(interval);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/outage");
    window.location.reload();
  };

  const handleSelectOutage = (item) => {
    setSelectedOutage(item);
    const mapSection = document.querySelector(".leaflet-map-wrapper");
    if (mapSection) mapSection.scrollIntoView({ behavior: "smooth", block: "center" });
  };

  return (
    <>
      {/* ================= Header / Navbar ================= */}
     <header>
  <div className="navbar">
    <div className="logo">
      <img
        src={`${import.meta.env.BASE_URL}images/logo.png`}
        alt="PLDT Logo"
        width="50"
        height="50"
      />
      <span>PLDT Smart Support</span>
    </div>

    <nav>
      {/* Home */}
      <Link
        to="/"
        className="nav-link"
        onMouseEnter={e => {
          const img = e.currentTarget.querySelector("img");
          img.src = `${import.meta.env.BASE_URL}images/home.png`;
        }}
        onMouseLeave={e => {
          const img = e.currentTarget.querySelector("img");
          img.src = `${import.meta.env.BASE_URL}images/home white.png`;
        }}
      >
        <img
          src={`${import.meta.env.BASE_URL}images/home white.png`}
          alt="Home"
          className="nav-icon"
        />
        <span>Home</span>
      </Link>

      {/* Chat */}
      <Link
        to="/chat"
        className="nav-link"
        onMouseEnter={e => {
          const img = e.currentTarget.querySelector("img");
          img.src = `${import.meta.env.BASE_URL}images/chat.png`;
        }}
        onMouseLeave={e => {
          const img = e.currentTarget.querySelector("img");
          img.src = `${import.meta.env.BASE_URL}images/chat white.png`;
        }}
      >
        <img
          src={`${import.meta.env.BASE_URL}images/chat white.png`}
          alt="Chat"
          className="nav-icon"
        />
        <span>Chat Support</span>
      </Link>

      {/* Outage Map */}
      <Link
        to="/outage"
        className="nav-link"
        onMouseEnter={e => {
          const img = e.currentTarget.querySelector("img");
          img.src = `${import.meta.env.BASE_URL}images/map.png`;
        }}
        onMouseLeave={e => {
          const img = e.currentTarget.querySelector("img");
          img.src = `${import.meta.env.BASE_URL}images/map white.png`;
        }}
      >
        <img
          src={`${import.meta.env.BASE_URL}images/map white.png`}
          alt="Outage Map"
          className="nav-icon"
        />
        <span>Outage Map</span>
      </Link>

      {/* Router Setup */}
      <Link
        to="/router"
        className="nav-link"
        onMouseEnter={e => {
          const img = e.currentTarget.querySelector("img");
          img.src = `${import.meta.env.BASE_URL}images/router.png`;
        }}
        onMouseLeave={e => {
          const img = e.currentTarget.querySelector("img");
          img.src = `${import.meta.env.BASE_URL}images/router white.png`;
        }}
      >
        <img
          src={`${import.meta.env.BASE_URL}images/router white.png`}
          alt="Router Setup"
          className="nav-icon"
        />
        <span>Router Setup</span>
      </Link>

      {/* Auth */}
      {!token ? (
        <Link
          to="/login"
          className="nav-link auth"
          onMouseEnter={e => {
            const img = e.currentTarget.querySelector("img");
            img.src = `${import.meta.env.BASE_URL}images/login.png`;
          }}
          onMouseLeave={e => {
            const img = e.currentTarget.querySelector("img");
            img.src = `${import.meta.env.BASE_URL}images/login white.png`;
          }}
        >
          <img
            src={`${import.meta.env.BASE_URL}images/login white.png`}
            alt="Sign In"
            className="nav-icon"
          />
          <span>Sign In</span>
        </Link>
      ) : (
        <>
          <span className="welcome-user">
            Welcome, {user?.firstName || user?.username || "User"}
          </span>
          <button className="auth" onClick={handleLogout}>
            Logout
          </button>
        </>
      )}
    </nav>
  </div>
</header>

      {/* ================= Map + Background Section ================= */}
      <section
        className="outage-bg"
        style={{
          backgroundImage: `linear-gradient(rgba(0,0,0,0.3), rgba(0,0,0,0.3)), url(${import.meta.env.BASE_URL}images/outage-bg.jpg)`,
        }}
      >
        <div className="overlay">
          <h1 className="outage-title">Network Outage Map</h1>
          <p className="last-refresh">Last refreshed: {lastRefresh || "Loading..."}</p>
          {error && <p style={{ color: "red" }}>{error}</p>}

          <div className="map-status-container">
            {/* Map */}
            <div className="leaflet-map-wrapper">
              <MapContainer center={[14.676, 121.0437]} zoom={11} scrollWheelZoom={true} className="leaflet-map">
                <TileLayer
                  attribution="&copy; OpenStreetMap contributors"
                  url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                />
                <MapFocus selectedOutage={selectedOutage} markerRefs={markerRefs} />
                {outages.map((item) => (
                  <Marker
                    key={item.id}
                    position={[item.lat, item.lng]}
                    ref={(ref) => { if (ref) markerRefs.current[item.id] = ref; }}
                  >
                    <Popup>
                      <strong>{item.area}</strong><br />
                      Status: {item.status}<br />
                      Severity: {item.severity}<br />
                      Affected Users: {item.affectedUsers}<br />
                      Estimated Restoration: {item.estimatedRestoration}<br />
                      Last Updated: {item.lastUpdated}
                    </Popup>
                  </Marker>
                ))}
              </MapContainer>
            </div>

            {/* Outage statuses scrollable on right */}
            <div className="outage-list">
              {outages.length === 0 ? (
                <p>No outage data available.</p>
              ) : (
                outages.map((item) => (
                  <div key={item.id} className="history-item">
                    <button className="outage-location-link" onClick={() => handleSelectOutage(item)}>
                      {item.area}
                    </button>
                    <p>Status: {item.status}</p>
                    <p>Severity: {item.severity}</p>
                    <p>Affected Users: {item.affectedUsers}</p>
                    <p>Estimated Restoration: {item.estimatedRestoration}</p>
                    <p>Last Updated: {item.lastUpdated}</p>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}