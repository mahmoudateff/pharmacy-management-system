import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const [role, setRole] = useState("cashier");
  const [show, setShow] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    // trigger animation on mount
    setTimeout(() => setShow(true), 100);
  }, []);

  const handleLogin = () => {
    setShow(false); // animate out first

    setTimeout(() => {
      localStorage.setItem("pharmacy_user", role);

      if (role === "admin") navigate("/admin");
      else navigate("/sell");
    }, 300);
  };

  return (
    <div style={styles.wrapper}>
      <div
        style={{
          ...styles.card,
          opacity: show ? 1 : 0,
          transform: show ? "translateY(0px)" : "translateY(30px)",
        }}
      >
        <h1 style={styles.title}>💊 Pharmacy System</h1>
        <p style={styles.subtitle}>Select your role to continue</p>

        <div style={styles.toggleBox}>
          <button
            onClick={() => setRole("admin")}
            style={{
              ...styles.toggleBtn,
              background: role === "admin" ? "#4f46e5" : "transparent",
              color: role === "admin" ? "#fff" : "#333",
            }}
          >
            Admin
          </button>

          <button
            onClick={() => setRole("cashier")}
            style={{
              ...styles.toggleBtn,
              background: role === "cashier" ? "#4f46e5" : "transparent",
              color: role === "cashier" ? "#fff" : "#333",
            }}
          >
            Cashier
          </button>
        </div>

        <button onClick={handleLogin} style={styles.button}>
          Login
        </button>
      </div>
    </div>
  );
}

const styles = {
  wrapper: {
    height: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    background: "linear-gradient(135deg, #667eea, #764ba2)",
  },

  card: {
    width: 350,
    padding: 30,
    borderRadius: 16,
    textAlign: "center",
    background: "rgba(255,255,255,0.15)",
    backdropFilter: "blur(10px)",
    boxShadow: "0 8px 30px rgba(0,0,0,0.2)",
    color: "#fff",
    transition: "all 0.5s ease", // 👈 animation magic
  },

  title: {
    marginBottom: 5,
    fontSize: 24,
    fontWeight: "bold",
  },

  subtitle: {
    fontSize: 13,
    opacity: 0.8,
    marginBottom: 20,
  },

  toggleBox: {
    display: "flex",
    gap: 10,
    marginBottom: 20,
  },

  toggleBtn: {
    flex: 1,
    padding: 10,
    borderRadius: 10,
    border: "1px solid rgba(255,255,255,0.4)",
    cursor: "pointer",
    fontWeight: "bold",
    transition: "0.3s",
  },

  button: {
    width: "100%",
    padding: 12,
    borderRadius: 10,
    border: "none",
    background: "#111827",
    color: "white",
    fontWeight: "bold",
    cursor: "pointer",
    transition: "0.3s",
  },
};