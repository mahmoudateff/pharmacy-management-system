import React, { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import { useNavigate } from "react-router-dom";

export default function Alerts() {
    const navigate = useNavigate();
  const [medicines, setMedicines] = useState([]);

  const [request, setRequest] = useState("");
  const [requests, setRequests] = useState([]);

  useEffect(() => {
    const data =
      JSON.parse(localStorage.getItem("pharmacy_products")) || [];
    setMedicines(data);
  }, []);

  // 🔴 Out of Stock (الأهم في الأول)
  const outOfStock = medicines.filter(
    (m) =>
      Number(m.remainingStrips) === 0 &&
      Number(m.boxes) === 0
  );

  // 🟩 Special Requests
  const addRequest = () => {
    if (!request.trim()) return;

    const newItem = {
      id: Date.now(),
      text: request,
    };

    setRequests([...requests, newItem]);
    setRequest("");
  };

  const deleteRequest = (id) => {
    setRequests(requests.filter((r) => r.id !== id));
  };

  // 🟠 Almost Finished
const almostFinished = medicines.filter(
  (m) =>
    // الحالة الأولى: باقي علبة واحدة
    Number(m.boxes) === 1 ||

    // الحالة الثانية: لا توجد علب كاملة
    // وباقي شريط أو شريطان فقط
    (
      Number(m.boxes) === 0 &&
      (
        Number(m.remainingStrips) === 1 ||
        Number(m.remainingStrips) === 2
      )
    )
);

  return (
    <div style={styles.page}>
      <Navbar />

      <button onClick={() => navigate("/admin")} style={styles.backBtn}>
  ← Back
</button>


      <div style={styles.container}>
        <h1 style={styles.title}>⚠️ Stock Alerts Dashboard</h1>

        {/* 🔴 SECTION 1 - OUT OF STOCK */}
        <div style={styles.card}>
          <h2 style={styles.sectionTitle}>
            🔴 Out of Stock (Finished)
          </h2>

          {outOfStock.length === 0 ? (
            <p>No medicines are fully out of stock</p>
          ) : (
            <table style={styles.table}>
              <thead>
                <tr>
                  <th style={styles.th}>Medicine</th>
                  <th style={styles.th}>Boxes</th>
                  <th style={styles.th}>Remaining Strips</th>
                </tr>
              </thead>
              <tbody>
                {outOfStock.map((m) => (
                  <tr key={m.id}>
                    <td style={styles.td}>{m.name}</td>
                    <td style={styles.td}>{m.boxes}</td>
                    <td style={styles.td}>{m.remainingStrips}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>

        {/* 🟩 SECTION 2 - SPECIAL REQUESTS */}
        <div style={styles.card}>
          <h2 style={styles.sectionTitle}>
            🟩 Special Orders / Requests
          </h2>

          <div style={styles.inputRow}>
            <input
              type="text"
              placeholder="Add product you want to order..."
              value={request}
              onChange={(e) => setRequest(e.target.value)}
              style={styles.input}
            />

            <button onClick={addRequest} style={styles.addBtn}>
              Add
            </button>
          </div>

          <ul style={{ marginTop: "15px" }}>
            {requests.map((r) => (
              <li key={r.id} style={styles.listItem}>
                📦 {r.text}

                <button
                  onClick={() => deleteRequest(r.id)}
                  style={styles.deleteBtn}
                >
                  Delete
                </button>
              </li>
            ))}
          </ul>
        </div>

        {/* 🟠 SECTION 3 - ALMOST FINISHED */}
        <div style={styles.card}>
          <h2 style={styles.sectionTitle}>
            🟠 Almost Finished
          </h2>

          {almostFinished.length === 0 ? (
            <p>No low stock medicines</p>
          ) : (
            <table style={styles.table}>
              <thead>
                <tr>
                  <th style={styles.th}>Medicine</th>
                  <th style={styles.th}>Boxes</th>
                  <th style={styles.th}>Remaining Strips</th>
                </tr>
              </thead>
              <tbody>
                {almostFinished.map((m) => (
                  <tr key={m.id}>
                    <td style={styles.td}>{m.name}</td>
                    <td style={styles.td}>{m.boxes}</td>
                    <td style={styles.td}>{m.remainingStrips}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </div>
  );
}

const styles = {
  page: {
    background: "#f8fafc",
    minHeight: "100vh",
  },

  container: {
    padding: "25px",
    maxWidth: "1200px",
    margin: "auto",
  },

  title: {
    fontSize: "28px",
    fontWeight: "800",
    marginBottom: "20px",
    color: "#0f172a",
  },

  card: {
    background: "#fff",
    padding: "20px",
    borderRadius: "16px",
    marginBottom: "20px",
    boxShadow: "0 8px 20px rgba(0,0,0,0.05)",
  },

  sectionTitle: {
    fontSize: "18px",
    fontWeight: "700",
    marginBottom: "15px",
  },

  table: {
    width: "100%",
    borderCollapse: "collapse",
  },

  th: {
    background: "#f1f5f9",
    padding: "12px",
    textAlign: "center",
  },

  td: {
    padding: "12px",
    textAlign: "center",
    borderBottom: "1px solid #eee",
  },

  inputRow: {
    display: "flex",
    gap: "10px",
  },

  input: {
    flex: 1,
    padding: "12px",
    borderRadius: "10px",
    border: "1px solid #e2e8f0",
    outline: "none",
  },

  addBtn: {
    background: "#2563eb",
    color: "white",
    border: "none",
    borderRadius: "10px",
    padding: "12px 16px",
    cursor: "pointer",
    fontWeight: "600",
  },

  deleteBtn: {
    marginLeft: "10px",
    background: "#ef4444",
    color: "white",
    border: "none",
    borderRadius: "8px",
    padding: "5px 10px",
    cursor: "pointer",
  },

  listItem: {
    display: "flex",
    justifyContent: "space-between",
    marginTop: "10px",
    padding: "8px",
    background: "#f8fafc",
    borderRadius: "8px",
  },
  backBtn: {
  background: "#0f172a",
  color: "white",
  border: "none",
  padding: "10px 16px",
  borderRadius: "10px",
  cursor: "pointer",
  fontWeight: "600",
  margin: "10px 10px 0",
  display: "inline-block",
},
};