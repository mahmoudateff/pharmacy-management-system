
import React, { useEffect, useRef, useState } from "react";
import Navbar from "../components/Navbar";
import { useNavigate } from "react-router-dom";

export default function Admin() {
  const navigate = useNavigate();
  const [medicines, setMedicines] = useState([]);
  const [search, setSearch] = useState("");
  const [searchType, setSearchType] = useState("name");
  const [editId, setEditId] = useState(null);
  const formRef = useRef(null);
  

  const [form, setForm] = useState({
    name: "",
    category: "tablets",
    active: "",
    boxes: "",
    stripsPerBox: "",
    boxPrice: "",
    expiryDate: "",
  });

  useEffect(() => {
    const data = JSON.parse(localStorage.getItem("pharmacy_products")) || [];
    setMedicines(data);
  }, []);

  const saveData = (data) => {
    localStorage.setItem("pharmacy_products", JSON.stringify(data));
    setMedicines(data);
  };

  const addMedicine = () => {
      console.log("editId:", editId);

    if (!form.name || !form.boxes || !form.stripsPerBox || !form.boxPrice) {
      return;
    }
    const oldMedicine = medicines.find((m) => m.id === editId);

    const medicine = {
      id: editId !== null ? editId : Date.now(),
      name: form.name,
      category: form.category,
      active: form.active,
      boxes: Number(form.boxes),
      stripsPerBox: Number(form.stripsPerBox),
      boxPrice: Number(form.boxPrice),
  stripPrice:
  Number(form.stripsPerBox)
    ? Number(form.boxPrice) / Number(form.stripsPerBox)
    : 0,
 expiryDate: form.expiryDate,

remainingStrips:
  editId !== null
    ? oldMedicine?.remainingStrips || 0
    : 0,

    };

    let updated;

    if (editId !== null) {
      
      updated = medicines.map((m) =>
        m.id === editId ? medicine : m
      );
    } else {
      updated = [...medicines, medicine];
    }

    saveData(updated);

    setForm({
      name: "",
      category: "tablets",
      active: "",
      boxes: "",
      stripsPerBox: "",
      boxPrice: "",
      expiryDate: "",
    });

    setEditId(null);
  };

  const deleteMedicine = (id) => {
    const filtered = medicines.filter((m) => m.id !== id);
    saveData(filtered);
  };

  const resetForm = () => {
  setForm({
    name: "",
    category: "tablets",
    active: "",
    boxes: "",
    stripsPerBox: "",
    boxPrice: "",
    expiryDate: "",
  });

  setEditId(null);
};

const filteredMedicines = medicines.filter((m) => {
  const query = search.toLowerCase().trim();

  if (query === "") return true;

  if (searchType === "name") {
    return (m.name || "").toLowerCase().startsWith(query);
  }

  if (searchType === "active") {
    return (m.active || "").toLowerCase().startsWith(query);
  }

  if (searchType === "category") {
    return (m.category || "").toLowerCase().startsWith(query);
  }

  return true;
}).sort((a, b) => a.name.localeCompare(b.name));


  return (
    <div style={styles.page}>
      <Navbar />

      <div style={styles.container}>
        <div style={styles.header}>
          <h1 style={styles.title}>💊 Pharmacy Inventory</h1>

<button
  onClick={() => navigate("/alerts")}
  style={styles.alertBtn}
  onMouseOver={(e) => {
    e.currentTarget.style.transform = "translateY(-4px) scale(1.04)";
    e.currentTarget.style.boxShadow =
      "0 20px 40px rgba(17, 24, 39, 0.35)";
    e.currentTarget.style.background =
      "linear-gradient(135deg, #ff0000, #000000)";
  }}
  onMouseOut={(e) => {
    e.currentTarget.style.transform = "translateY(0) scale(1)";
    e.currentTarget.style.boxShadow =
      "0 10px 30px rgba(17, 24, 39, 0.25), inset 0 1px 0 rgba(255,255,255,0.08)";
    e.currentTarget.style.background =
      "linear-gradient(135deg, #111827, #1f2937)";
  }}
>
  <span style={{ fontSize: "18px" }}>⚠️</span>
  Stock Alerts
</button>


<button
  onClick={() => navigate("/expiry-alerts")}
  style={styles.alertBtn}
  onMouseOver={(e) => {
    e.currentTarget.style.transform = "translateY(-4px) scale(1.04)";
    e.currentTarget.style.boxShadow =
      "0 20px 40px rgba(17, 24, 39, 0.35)";
    e.currentTarget.style.background =
      "linear-gradient(135deg, #ff0000, #000000)";
  }}
  onMouseOut={(e) => {
    e.currentTarget.style.transform = "translateY(0) scale(1)";
    e.currentTarget.style.boxShadow =
      "0 10px 30px rgba(17, 24, 39, 0.25), inset 0 1px 0 rgba(255,255,255,0.08)";
    e.currentTarget.style.background =
      "linear-gradient(135deg, #111827, #1f2937)";
  }}
>
  <span style={{ fontSize: "18px" }}></span>
  ⏳ Expiry Alerts
</button>




<div style={styles.searchBox}>
  <select
    value={searchType}
    onChange={(e) => setSearchType(e.target.value)}
    style={styles.searchSelect}
  >
    <option value="name">Search by Name</option>
    <option value="active">Search by Active Ingredient</option>
    <option value="category">Search by Category</option>
  </select>

  <input
    type="text"
    placeholder="Type to search..."
    value={search}
    onChange={(e) => setSearch(e.target.value)}
    style={styles.search}
  />
</div>
        </div>

        <div ref={formRef} style={styles.card}>
          <h2 style={styles.sectionTitle}>
            {editId ? "✏ Update Medicine" : "➕ Add Medicine"}
          </h2>

          <div style={styles.formGrid}>
            <input
              type="text"
              placeholder="Medicine Name"
              value={form.name}
              onChange={(e) =>
                setForm({ ...form, name: e.target.value })
              }
              style={styles.input}
            />

            <select
              value={form.category}
              onChange={(e) =>
                setForm({ ...form, category: e.target.value })
              }
              style={styles.input}
            >
              <option value="tablets">Tablets</option>
              <option value="syrup">Syrup</option>
              <option value="drops">Drops</option>
              <option value="injection">Injection</option>
              <option value="cream">Cream</option>
              <option value="jel">jel</option>
              <option value="LOTION">LOTION</option>
              <option value="Anti-poitic">Anti-poitic</option>
              <option value="Cosmetics">Cosmetics</option>
              <option value="Medical tools">Medical tools</option>
              <option value="Patch">Patch</option>
              <option value="Mouthwash">Mouthwash</option>

              
            </select>

            <input
              type="text"
              placeholder="Active Ingredient"
              value={form.active}
              onChange={(e) =>
                setForm({ ...form, active: e.target.value })
              }
              style={styles.input}
            />

            <input
              type="number"
              placeholder="Number Of Boxes"
              value={form.boxes || ""}
              onChange={(e) =>
                setForm({ ...form, boxes: e.target.value })
              }
              style={styles.input}
            />

            <input
              type="number"
              placeholder="Strips Per Box"
              value={form.stripsPerBox || ""}
              onChange={(e) =>
                setForm({
                  ...form,
                  stripsPerBox: e.target.value,
                })
              }
              style={styles.input}
            />

            <input
              type="number"
              placeholder="Box Price"
              value={form.boxPrice || ""}
              onChange={(e) =>
                setForm({
                  ...form,
                  boxPrice: e.target.value,
                })
              }
              style={styles.input}
            />
            <input
  type="date"
  value={form.expiryDate}
  onChange={(e) =>
    setForm({ ...form, expiryDate: e.target.value })
  }
  style={styles.input}
/>
          </div>

          {form.boxPrice && form.stripsPerBox && (
            <div style={styles.priceBox}>
              Strip Price =
              {" "}
              {(
                Number(form.boxPrice) /
                Number(form.stripsPerBox)
              ).toFixed(2)}
              {" "}
              EGP
            </div>
          )}

<div style={styles.buttonGroup}>
  <button onClick={addMedicine} style={styles.button}>
    {editId ? "Update Medicine" : "Add Medicine"}
  </button>

  <button onClick={resetForm} style={styles.cancelFormBtn}>
    {editId ? "Cancel Edit" : "Clear Form"}
  </button>
</div>
        </div>

        <div style={styles.tableCard}>
          <table style={styles.table}>
            <thead>
              <tr>
                <th style={styles.th}>Medicine</th>
                <th style={styles.th}>Category</th>
                <th style={styles.th}>Active Ingredient</th>
                <th style={styles.th}>Boxes</th>
                <th style={styles.th}>Remaining Strips</th>
                <th style={styles.th}>Strips/Box</th>
                <th style={styles.th}>Box Price</th>
                <th style={styles.th}>Strip Price</th>
                <th style={styles.th}>Expiry Date</th>
                <th style={styles.th}>Actions</th>
              </tr>
            </thead>

            <tbody>
              {filteredMedicines.map((m) => (
                <tr key={m.id} style={styles.row}>
                  <td style={styles.nameCell}>{m.name}</td>

                  <td style={styles.td}>
                    <span style={styles.categoryTag}>
                      {m.category}
                    </span>
                  </td>

                  <td style={styles.td}>{m.active}</td>

                  <td style={styles.td}>{m.boxes}</td>
                  
                  <td style={styles.td}> {m.remainingStrips}</td>

                  <td style={styles.td}>{m.stripsPerBox}</td>

                  <td style={styles.td}>{m.boxPrice} EGP</td>

                  <td style={styles.priceCell}>
                    {Number(m.stripPrice || 0).toFixed(2)} EGP
                  </td>

<td style={styles.td}>
{m.expiryDate
  ? new Date(m.expiryDate).toLocaleDateString("en-GB")
  : "No Date"}
</td>

                  <td style={styles.td}>
                    <div style={styles.actionBox}>
                      <button
                        onClick={() => {
                          setForm({
                            name: m.name,
                            category: m.category,
                            active: m.active,
                            boxes: m.boxes,
                            stripsPerBox: m.stripsPerBox,
                            boxPrice: m.boxPrice,
                            expiryDate: m.expiryDate || "",
                          });

                          setEditId(m.id);
                            formRef.current?.scrollIntoView({
                             behavior: "smooth",
                             block: "start",
                           });
                        }}
                        style={styles.editBtn}
                      >
                        Edit
                      </button>

                      <button
                        onClick={() => deleteMedicine(m.id)}
                        style={styles.deleteBtn}
                      >
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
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
    padding: "25px",
  },

  header: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: "20px",
    flexWrap: "wrap",
    gap: "15px",
  },

  title: {
    margin: 0,
    color: "#0f172a",
  },

  search: {
    width: "350px",
    padding: "12px",
    borderRadius: "10px",
    border: "1px solid #cbd5e1",
    outline: "none",
    fontSize: "14px",
  },

  card: {
    background: "white",
    padding: "20px",
    borderRadius: "18px",
    marginBottom: "25px",
    boxShadow: "0 2px 10px rgba(0,0,0,0.05)",
  },

  sectionTitle: {
    marginBottom: "18px",
    color: "#0f172a",
  },

  formGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit,minmax(220px,1fr))",
    gap: "15px",
  },

  input: {
    padding: "12px",
    border: "1px solid #cbd5e1",
    borderRadius: "10px",
    fontSize: "14px",
    outline: "none",
  },

  priceBox: {
    marginTop: "15px",
    background: "#dcfce7",
    color: "#166534",
    padding: "12px",
    borderRadius: "10px",
    fontWeight: "bold",
  },

  button: {
    width: "100%",
    marginTop: "18px",
    padding: "12px",
    border: "none",
    borderRadius: "10px",
    background: "#2563eb",
    color: "white",
    fontSize: "15px",
    fontWeight: "bold",
    cursor: "pointer",
  },

  tableCard: {
    background: "white",
    borderRadius: "18px",
    overflowX: "auto",
    boxShadow: "0 2px 10px rgba(0,0,0,0.05)",
  },

  table: {
    width: "100%",
    borderCollapse: "collapse",
    minWidth: "1200px",
  },

  th: {
    background: "#f8fafc",
    padding: "18px 14px",
    textAlign: "center",
    borderBottom: "1px solid #e2e8f0",
    fontSize: "14px",
    color: "#334155",
  },

  row: {
    borderBottom: "1px solid #f15f9",
  },

  td: {
    padding: "16px 14px",
    textAlign: "center",
    color: "#47556",
    fontSize: "14px",
  },

  nameCell: {
    padding: "16px 14px",
    textAlign: "center",
    fontWeight: "bold",
    color: "#0f172a",
    minWidth: "200px",
  },

  priceCell: {
    padding: "16px 14px",
    textAlign: "center",
    fontWeight: "bold",
    color: "#16a34a",
  },

  categoryTag: {
    background: "#dbeafe",
    color: "#2563eb",
    padding: "5px 12px",
    borderRadius: "20px",
    fontSize: "12px",
    fontWeight: "bold",
  },

  actionBox: {
    display: "flex",
    justifyContent: "center",
    gap: "8px",
  },

  editBtn: {
    background: "#f59e0b",
    color: "white",
    border: "none",
    borderRadius: "8px",
    padding: "7px 14px",
    cursor: "pointer",
  },

  deleteBtn: {
    background: "#ef4444",
    color: "white",
    border: "none",
    borderRadius: "8px",
    padding: "7px 14px",
    cursor: "pointer",
  },

alertBtn: {
  position: "relative",
  overflow: "hidden",
  background: "linear-gradient(135deg, #111827, #1f2937)",
  color: "#ffffff",
  border: "1px solid rgba(255,255,255,0.08)",
  borderRadius: "16px",
  padding: "10px 26px",
  fontSize: "14px",
  fontWeight: "700",
  letterSpacing: "0.5px",
  cursor: "pointer",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  gap: "10px",
  minWidth: "190px",
  height: "50px",
  boxShadow:
    "0 10px 30px rgba(17, 24, 39, 0.25), inset 0 1px 0 rgba(255,255,255,0.08)",
  transition: "all 0.35s ease",
},

searchBox: {
  display: "flex",
  gap: "10px",
  alignItems: "center",
  flexWrap: "wrap",
  
},

searchSelect: {
  padding: "12px",
  borderRadius: "10px",
  border: "1px solid #000000",
  outline: "none",
  fontSize: "14px",
  minWidth: "220px",
  background: "#5a585d",
  color: "#ffffff",
},

buttonGroup: {
  display: "flex",
  gap: "70px",
  marginTop: "18px",
},

cancelFormBtn: {
  flex: 1,
  padding: "12px",
  border: "none",
  borderRadius: "10px",
  background: "#000000",
  color: "white",
  fontSize: "15px",
  fontWeight: "bold",
  cursor: "pointer",
},
};
