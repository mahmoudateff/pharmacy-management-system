import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";

export default function Sales() {
    const navigate = useNavigate();
  const [sales, setSales] = useState([]);
  const [selectedDay, setSelectedDay] = useState(null);
const [selectedInvoice, setSelectedInvoice] = useState(null);

  const [fromDate, setFromDate] = useState("");
  const [toDate, setToDate] = useState("");

  const handleSelectDay = (date, data) => {
  setSelectedInvoice(null);

  setSelectedDay({
    type: "day",
    date,
    sales: data.sales,
    total: data.total,
  });
};

const handleSelectInvoice = (sale) => {
  setSelectedInvoice(sale);
  
};

  useEffect(() => {
    const data =
      JSON.parse(localStorage.getItem("pharmacy_sales")) || [];
    setSales([...data].reverse());
  }, []);

  // FILTER BETWEEN DATES
  const filteredSales = sales.filter((s) => {
    const saleDate = new Date(s.date).toLocaleDateString("en-CA");

    if (fromDate && saleDate < fromDate) return false;
    if (toDate && saleDate > toDate) return false;

    return true;
  });

  // TOTAL REVENUE
  const totalRevenue = filteredSales.reduce(
    (acc, s) => acc + s.total,
    0
  );

  const groupedSales = filteredSales.reduce((acc, sale) => {
  const date = new Date(sale.date).toLocaleDateString("en-CA");

  if (!acc[date]) {
    acc[date] = {
      total: 0,
      count: 0,
      sales: [],
    };
  }

  acc[date].total += sale.total;
  acc[date].count += 1;
  acc[date].sales.push(sale);

  return acc;
}, {});

  return (
    <div style={styles.page}>
      <Navbar />
      <button
          onClick={() => navigate(-1)}
          style={styles.backBtn}
>
          = ⬅ Back
</button>

      <div style={styles.container}>
        <h1>💰 Sales Dashboard</h1>

        {/* DASHBOARD */}
        <div style={styles.dashboard}>
          <div>🧾 Orders: {filteredSales.length}</div>
          <div>
            💰 Total: {totalRevenue.toFixed(2)} EGP
          </div>
        </div>

        {/* FILTER */}
        <div style={styles.filterBox}>
          <input
            type="date"
            value={fromDate}
            onChange={(e) => setFromDate(e.target.value)}
            style={styles.dateInput}
          />

          <input
            type="date"
            value={toDate}
            onChange={(e) => setToDate(e.target.value)}
            style={styles.dateInput}
          />
        </div>

        {/* SALES LIST */}
<div style={styles.list}>
  {Object.entries(groupedSales).map(([date, data]) => (
    <div
      key={date}
      style={styles.card}
      
onClick={() => handleSelectDay(date, data)}
    >
      <div>
        <h3>📅 {date}</h3>
        <p>🧾 Orders: {data.count}</p>
      </div>

      <h3 style={{ color: "#16a34a" }}>
        {data.total.toFixed(2)} EGP
      </h3>
    </div>
  ))}
</div>

        {/* MODAL */}
{selectedDay && (
  <div style={styles.modalOverlay}>
    <div style={styles.modal}>
      <button
        onClick={() => setSelectedDay(null)}
        style={styles.topCloseBtn}
      >
        ✖
      </button>

      <h2>📅 Day Report</h2>

      <p>
        <b>Date:</b> {selectedDay.date}
      </p>

      <p>
        <b>Total:</b> {selectedDay.total.toFixed(2)} EGP
      </p>

      <p>
        <b>Invoices:</b> {selectedDay.sales.length}
      </p>

<div style={{ marginTop: "10px" }}>
{selectedDay.sales.map((sale) => (
<div
  key={sale.id}
onClick={() => handleSelectInvoice(sale)}
  style={{
    marginBottom: "15px",
    padding: "10px",
    border: "1px solid #e2e8f0",
    borderRadius: "10px",
    background: "#f8fafc",
    cursor: "pointer",
  }}
>
  
    <div style={{ fontWeight: "bold", marginBottom: "8px" }}>
      🧾 Invoice #{sale.saleNumber}
    </div>

    <div style={{ fontSize: "12px", color: "#64748b" }}>
  ⏰ {new Date(sale.date).toLocaleTimeString()}
</div>

    {sale.items.map((item) => (
      <div key={item.id} style={styles.item}>
        <div>
          <b>{item.name}</b>

          <div style={{ fontSize: "12px", color: "#2563eb" }}>
            🏷 {item.category}
          </div>

          <div style={{ fontSize: "12px", color: "#64748b" }}>
            {item.type === "box" ? "📦 Box" : "💊 Strip"} × {item.qty}
          </div>
        </div>

        <div>
          {(item.qty * item.price).toFixed(2)} EGP
        </div>
      </div>
    ))}

    <div style={{ textAlign: "right", fontWeight: "bold", marginTop: "8px" }}>
      Total: {sale.total.toFixed(2)} EGP
    </div>
  </div>
))}
</div>

      <button
        onClick={() => setSelectedDay(null)}
        style={styles.closeBtn}
      >
        Close
      </button>
    </div>
  </div>
)}

{selectedInvoice && (
  <div style={styles.modalOverlay}>
    <div style={styles.modal}>
      <h2>🧾 Invoice Details</h2>

      <p>
        <b>Invoice #:</b> {selectedInvoice.saleNumber}
      </p>

      <p>
        <b>Date:</b>{" "}
        {new Date(selectedInvoice.date).toLocaleString()}
      </p>

      <p>
        <b>Total:</b>{" "}
        {selectedInvoice.total.toFixed(2)} EGP
      </p>

      <div style={styles.items}>
        {selectedInvoice.items.map((i) => (
          <div key={i.id} style={styles.item}>
            <div>
              <b>{i.name}</b>

              <div style={{ fontSize: "12px", color: "#2563eb" }}>
                🏷 {i.category}
              </div>

              <div style={{ fontSize: "12px", color: "#64748b" }}>
                {i.type === "box" ? "📦 Box" : "💊 Strip"} × {i.qty}
              </div>
            </div>

            <div>
              {(i.qty * i.price).toFixed(2)} EGP
            </div>
          </div>
        ))}
      </div>

      <button
        onClick={() => handleSelectInvoice(null)}
        style={styles.closeBtn}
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



const styles = {
  page: {
    background: "#f1f5f9",
    minHeight: "100vh",
  },

  container: {
    padding: "20px",
  },

  dashboard: {
    display: "flex",
    justifyContent: "space-between",
    background: "#dcfce7",
    padding: "12px",
    borderRadius: "10px",
    marginBottom: "15px",
    fontWeight: "bold",
  },

  filterBox: {
    display: "flex",
    gap: "10px",
    marginBottom: "15px",
  },

  dateInput: {
    padding: "10px",
    borderRadius: "8px",
    border: "1px solid #cbd5e1",
  },

  list: {
    display: "flex",
    flexDirection: "column",
    gap: "12px",
  },

  card: {
    background: "white",
    padding: "15px",
    borderRadius: "12px",
    cursor: "pointer",
    boxShadow: "0 2px 10px rgba(0,0,0,0.05)",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
  },

  modalOverlay: {
    position: "fixed",
    top: 0,
    left: 0,
    width: "100%",
    height: "100%",
    background: "rgba(0,0,0,0.5)",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
  },

  modal: {
    position: "relative",
  background: "white",
  padding: "25px",
  borderRadius: "15px",

  width: "90%",
  maxWidth: "1000px",

  maxHeight: "90vh",
  overflowY: "auto",
  },

  items: {
    marginTop: "10px",
  },

  item: {
    display: "flex",
    justifyContent: "space-between",
    padding: "8px 0",
    borderBottom: "1px solid #eee",
  },

  closeBtn: {
    marginTop: "15px",
    width: "100%",
    padding: "10px",
    background: "#ef4444",
    color: "white",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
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

topCloseBtn: {
  position: "absolute",
  top: "15px",
  right: "15px",
  background: "transparent",
  border: "none",
  fontSize: "24px",
  cursor: "pointer",
  color: "#ff002f",
  fontWeight: "bold",
},
};