import React, { useEffect, useState } from "react";
import Navbar from "../components/Navbar";

export default function SalesHistory() {
  const [sales, setSales] = useState([]);
  const [selectedSale, setSelectedSale] = useState(null);

  const [fromDate, setFromDate] = useState("");
  const [toDate, setToDate] = useState("");
  const [fromTime, setFromTime] = useState("");
  const [toTime, setToTime] = useState("");

const formatDateTime = (date) => {
  const d = new Date(date);

  const day = d.getDate().toString().padStart(2, "0");
  const month = (d.getMonth() + 1).toString().padStart(2, "0");
  const year = d.getFullYear();

  let hours = d.getHours();
  const minutes = d.getMinutes().toString().padStart(2, "0");

  const ampm = hours >= 12 ? "PM" : "AM";

  hours = hours % 12;
  hours = hours ? hours : 12; // لو 0 نخليه 12

  return `${day}/${month}/${year} ${hours}:${minutes} ${ampm}`;
};

  useEffect(() => {
    const data =
      JSON.parse(localStorage.getItem("pharmacy_sales")) || [];

    data.sort((a, b) => new Date(b.date) - new Date(a.date));

    setSales(data);
  }, []);

  const filteredSales = sales.filter((sale) => {
    const saleDate = new Date(sale.date);

    if (fromDate) {
      const from = new Date(fromDate);
      if (saleDate < from) return false;
    }

    if (toDate) {
      const to = new Date(toDate);
      to.setHours(23, 59, 59, 999);
      if (saleDate > to) return false;
    }

    const saleTime = saleDate.toTimeString().slice(0, 5);

    if (fromTime && saleTime < fromTime) return false;
    if (toTime && saleTime > toTime) return false;

    return true;
  });

  return (
    <div style={styles.page}>
      <Navbar />

          <button
      onClick={() => window.history.back()}
      style={styles.backBtn}
    >
      ⬅ Back
    </button>

    <div style={styles.container}></div>

      <div style={styles.container}>
        <h1 style={{ marginBottom: "15px" }}>📜 Sales History</h1>

        {/* FILTERS */}
        <div style={styles.filters}>
          <input type="date" value={fromDate} onChange={(e) => setFromDate(e.target.value)} />
          <input type="date" value={toDate} onChange={(e) => setToDate(e.target.value)} />
          <input type="time" value={fromTime} onChange={(e) => setFromTime(e.target.value)} />
          <input type="time" value={toTime} onChange={(e) => setToTime(e.target.value)} />
        </div>

        {/* TABLE */}
        <div style={{ overflowX: "auto" }}>
          <table style={styles.table}>
            <thead>
              <tr>
                <th style={styles.th}>#</th>
                <th style={styles.th}>Invoice</th>
                <th style={styles.th}>Date & Time</th>
                <th style={styles.th}>Items</th>
                <th style={styles.th}>Total</th>
                <th style={styles.th}>Action</th>
              </tr>
            </thead>

            <tbody>
              {filteredSales.map((sale, index) => (
                <tr key={sale.id} style={styles.tr}>
                  <td style={styles.td}>{index + 1}</td>
                  <td style={styles.td}>#{sale.saleNumber}</td>
                  <td style={styles.td}>
                    {formatDateTime(sale.date)}
                  </td>
                  <td style={styles.td}>{sale.items.length}</td>
                  <td style={styles.td}>
                    {sale.total.toFixed(2)} EGP
                  </td>
                  <td style={styles.td}>
                    <button
                      style={styles.button}
                      onClick={() => setSelectedSale(sale)}
                    >
                      View
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* DETAILS */}
{selectedSale && (
  <div style={styles.modalOverlay}>
    <div style={styles.modal}>
      
      <h2>🧾 Invoice #{selectedSale.saleNumber}</h2>

      <p>
        {new Date(selectedSale.date).toLocaleString()}
      </p>

      <p>
  <b>Total Invoice:</b> {selectedSale.total.toFixed(2)} EGP
</p>

      <table style={styles.table}>
        <thead>
          <tr>
            <th style={styles.th}>Medicine</th>
            <th style={styles.th}>Type</th>
            <th style={styles.th}>Qty</th>
            <th style={styles.th}>Price</th>
            <th style={styles.th}>Total</th>
          </tr>
        </thead>

        <tbody>
          {selectedSale.items.map((item) => (
            <tr key={item.id}>
              <td style={styles.td}>{item.name}</td>
              <td style={styles.td}>{item.type}</td>
              <td style={styles.td}>{item.qty}</td>
              <td style={styles.td}>
                {item.price.toFixed(2)}
              </td>
              <td style={styles.td}>
                {(item.price * item.qty).toFixed(2)}
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <button
        style={styles.closeBtn}
        onClick={() => setSelectedSale(null)}
      >
        Close
      </button>

    </div>
  </div>
)}
      </div>
    </div>
  );
}

/* STYLES */
const styles = {
  page: {
    background: "#f1f5f9",
    minHeight: "100vh",
  },

  container: {
    padding: "20px",
  },

  filters: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(160px, 1fr))",
    gap: "10px",
    marginBottom: "20px",
    background: "white",
    padding: "15px",
    borderRadius: "10px",
  },

table: {
  width: "100%",
  borderCollapse: "collapse",
  background: "white",
  borderRadius: "10px",
  overflow: "hidden",
  fontSize: "14px",
},

th: {
  background: "#1e293b",
  color: "white",
  padding: "12px",
  textAlign: "center",
  fontSize: "13px",
},

td: {
  padding: "12px",
  textAlign: "center",
  borderBottom: "1px solid #e2e8f0",
  verticalAlign: "middle",
},

tr: {
  transition: "0.2s",
  cursor: "pointer",
},

trHover: {
  background: "#f1f5f9",
},

  button: {
    background: "#2563eb",
    color: "white",
    border: "none",
    padding: "6px 10px",
    borderRadius: "6px",
    cursor: "pointer",
  },

  details: {
    marginTop: "25px",
    background: "white",
    padding: "15px",
    borderRadius: "10px",
  },

  closeBtn: {
    marginTop: "10px",
    padding: "10px",
    width: "100%",
    background: "#ef4444",
    color: "white",
    border: "none",
    borderRadius: "8px",
  },

  backBtn: {
  margin: "10px 20px",
  padding: "8px 14px",
  background: "#334155",
  color: "white",
  border: "none",
  borderRadius: "8px",
  cursor: "pointer",
},
modalOverlay: {
  position: "fixed",
  top: 0,
  left: 0,
  width: "100vw",
  height: "100vh",
  background: "rgba(0,0,0,0.6)",
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  zIndex: 9999,
},

modal: {
  background: "white",
  padding: "20px",
  borderRadius: "12px",
  width: "90%",
  maxWidth: "900px",
  maxHeight: "90vh",
  overflowY: "auto",
},
};