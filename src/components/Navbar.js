import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Navbar() {
  const navigate = useNavigate();
  const [now, setNow] = useState(new Date());

  useEffect(() => {
    const interval = setInterval(() => {
      setNow(new Date());
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  const logout = () => {
    localStorage.removeItem("pharmacy_user");
    navigate("/");
  };

  const user = localStorage.getItem("pharmacy_user");

  return (
    <div style={styles.nav}>
      {/* LEFT - BRAND */}
      <div style={styles.left}>
        <div style={styles.logo}>💊 ATEF Pharmacy</div>
        <div style={styles.date}>
          {now.toLocaleDateString()} • {now.toLocaleTimeString()}
        </div>
      </div>

      {/* RIGHT - USER + ACTIONS */}
      <div style={styles.right}>
        <button
    onClick={() => navigate("/sales-history")}
    style={styles.navBtn}
  >
    📜 History
  </button>
      <button
  onClick={() => navigate("/sales")}
  style={styles.navBtn}
>
  📊 Sales
</button>

        <div style={styles.userBox}>
          👤 <span>{user}</span>
        </div>

        <button onClick={logout} style={styles.logoutBtn}>
          Logout
        </button>
      </div>
    </div>
  );
}

const styles = {
nav: {
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  padding: "14px 28px",


  background: "rgba(15, 23, 42, 0.85)",
  backdropFilter: "blur(12px)",

  color: "white",
  boxShadow: "0 10px 30px rgba(0,0,0,0.35)",

  borderBottom: "1px solid rgba(255,255,255,0.08)",

  top: 0,
  zIndex: 1000,
  
},

  left: {
    display: "flex",
    flexDirection: "column",
    gap: "3px",
  },

logo: {
  fontSize: "18px",
  fontWeight: "bold",
  letterSpacing: "1px",
  color: "#ffffff",
  textShadow: "0 0 10px rgb(145, 10, 10)",
},

  date: {
    fontSize: "12px",
    opacity: 0.85,
  },

  right: {
    display: "flex",
    alignItems: "center",
    gap: "12px",
  },

  userBox: {
    background: "rgba(255,255,255,0.15)",
    padding: "6px 12px",
    borderRadius: "20px",
    fontSize: "13px",
    backdropFilter: "blur(5px)",
  },

logoutBtn: {
  padding: "7px 16px",
  border: "none",
  borderRadius: "10px",
  cursor: "pointer",
  background: "linear-gradient(135deg,#ef4444,#dc2626)",
  color: "white",
  fontWeight: "bold",
  transition: "all 0.2s ease",
  boxShadow: "0 5px 15px rgba(239,68,68,0.3)",
},
navBtn: {
  padding: "7px 14px",
  border: "1px solid rgba(255,255,255,0.15)",
  borderRadius: "10px",
  cursor: "pointer",

  background: "rgba(255,255,255,0.05)",
  color: "white",

  fontWeight: "bold",
  transition: "all 0.25s ease",

  backdropFilter: "blur(8px)",
},
};