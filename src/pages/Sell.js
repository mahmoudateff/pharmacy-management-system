import React, { useEffect, useState } from "react";
import Navbar from "../components/Navbar";

export default function Sell() {
  const [medicines, setMedicines] = useState([]);
  const [search, setSearch] = useState("");
  const [searchType, setSearchType] = useState("name");
  const [category, setCategory] = useState("all");
  const [cart, setCart] = useState([]);
const [showConfirm, setShowConfirm] = useState(false);
  
  

  // LOAD INVENTORY
  useEffect(() => {
    const data =
      JSON.parse(localStorage.getItem("pharmacy_products")) || [];
    setMedicines(data);
  }, []);
  

  // SEARCH
const filteredMedicines = medicines
  .filter((m) => {
    const query = search.toLowerCase().trim();

    let matchesSearch = true;

    if (query !== "") {
      if (searchType === "name") {
        matchesSearch = (m.name || "")
          .toLowerCase()
          .startsWith(query);
      }

      if (searchType === "active") {
        matchesSearch = (m.active || "")
          .toLowerCase()
          .startsWith(query);
      }

      if (searchType === "category") {
        matchesSearch = (m.category || "")
          .toLowerCase()
          .startsWith(query);
      }
    }

    const matchesCategory =
      category === "all" ||
      m.category === category;

    return matchesSearch && matchesCategory;
  })
  .sort((a, b) => a.name.localeCompare(b.name));

  const getCartQty = (medicineId, type) => {
  const item = cart.find(
    (i) =>
      i.medicineId === medicineId &&
      i.type === type
  );

  return item ? item.qty : 0;
};

  // ADD TO CART
const addToCart = (medicine, type) => {
let price =
  type === "box"
    ? Number(medicine.boxPrice || 0)
    : Number(medicine.stripPrice || 0);

  const currentQty = getCartQty(
    medicine.id,
    type
  );

const totalStrips =
  medicine.boxes * medicine.stripsPerBox +
  (medicine.remainingStrips || 0);

let available = 0;

if (type === "box") {
  available = medicine.boxes;

  // كل box = stripsPerBox
  if (getCartQty(medicine.id, "box") + getCartQty(medicine.id, "strip") / medicine.stripsPerBox >= medicine.boxes) {
    alert("Not enough stock");
    return;
  }
}

if (type === "strip") {
  const usedStrips =
    getCartQty(medicine.id, "strip") +
    (getCartQty(medicine.id, "box") * medicine.stripsPerBox);

  if (usedStrips >= totalStrips) {
    alert("Not enough strips");
    return;
  }

  available = totalStrips;
}

  if (currentQty >= available) {
    alert("Not enough stock");
    return;
  }

  setCart((prev) => {
    const existing = prev.find(
      (i) =>
        i.medicineId === medicine.id &&
        i.type === type
    );

    if (existing) {
      return prev.map((i) =>
        i.medicineId === medicine.id &&
        i.type === type
          ? { ...i, qty: i.qty + 1 }
          : i
      );
    }

    return [
      ...prev,
      {
        id: Date.now(),
        medicineId: medicine.id,
        name: medicine.name,
        category: medicine.category,
        active: medicine.active,
        type,
        price,
        qty: 1,
      },
    ];
  });
};

  // CHANGE QTY
// CHANGE QTY
const changeQty = (id, value) => {
  setCart((prev) => {
    return prev
      .map((item) => {
        if (item.id !== id) return item;

        const newQty = item.qty + value;

        // لو الكمية أصبحت صفر أو أقل
        if (newQty <= 0) return null;

        // لو بنزود الكمية
        if (value > 0) {
          const medicine = medicines.find(
            (m) => m.id === item.medicineId
          );

          if (!medicine) return item;

          let available = 0;

          if (item.type === "box") {
            available = medicine.boxes;
          } else {
            available =
              medicine.boxes * medicine.stripsPerBox +
              (medicine.remainingStrips || 0);
          }

          if (newQty > available) {
            alert("Not enough stock");
            return item;
          }
        }

        return {
          ...item,
          qty: newQty,
        };
      })
      .filter(Boolean);
  });
};

  // REMOVE ITEM
  const removeItem = (id) => {
    setCart(cart.filter((item) => item.id !== id));
  };

  // TOTAL
const total = cart.reduce(
  (acc, item) =>
    acc + (Number(item.price || 0) * Number(item.qty || 0)),
  0
);

  // CHECKOUT
  const checkout = () => {
    if (cart.length === 0) return;

    let updatedMedicines = [...medicines];

    cart.forEach((item) => {
      const index = updatedMedicines.findIndex(
        (m) => m.id === item.medicineId
      );

      if (index !== -1) {
        for (let i = 0; i < item.qty; i++) {
          if (item.type === "box") {
            updatedMedicines[index].boxes -= 1;
          }

          if (item.type === "strip") {
            if (
              updatedMedicines[index].remainingStrips > 0
            ) {
              updatedMedicines[index].remainingStrips -= 1;
            } else {
              updatedMedicines[index].boxes -= 1;
              updatedMedicines[index].remainingStrips =
                updatedMedicines[index].stripsPerBox - 1;
            }
          }
        }
      }
    });

    localStorage.setItem(
      "pharmacy_products",
      JSON.stringify(updatedMedicines)
    );

    const oldInvoices =
      JSON.parse(localStorage.getItem("pharmacy_sales")) || [];
      const today = new Date().toISOString().split("T")[0];

const todayInvoices = oldInvoices.filter((inv) => {
  return (
    new Date(inv.date).toISOString().split("T")[0] === today
  );
});

const saleNumber = todayInvoices.length + 1;

    const invoice = {
      id: Date.now(),
      saleNumber: saleNumber,
      items: cart,
      total,
      date: new Date().toLocaleString(),
    };

    localStorage.setItem(
      "pharmacy_sales",
      JSON.stringify([...oldInvoices, invoice])
    );

    setMedicines(updatedMedicines);
    setCart([]);

    alert("Sale Completed Successfully");
  };

  return (
    <div style={styles.page}>
      <Navbar />

      <div style={styles.container}>
        {/* LEFT */}
        <div style={styles.left}>
          <div style={styles.card}>
            <h2>💊 Sell Medicines</h2>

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
<select
  value={category}
  onChange={(e) => setCategory(e.target.value)}
  style={styles.search}
>
  <option value="all">All Categories</option>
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
            <div style={styles.medicineGrid}>
              {filteredMedicines.map((m) => (
                <div key={m.id} style={styles.medicineCard}>
                  <h3 style={styles.medName}>{m.name}</h3>
                  <p style={styles.info}>{m.active}</p>

<div style={styles.expiry}>
  ⏳ Exp:
  {" "}
{m.expiryDate
  ? new Date(m.expiryDate).toLocaleDateString("en-GB")
  : "No Date"}
</div>
                  <div style={styles.categoryTag}>
                        {m.category}
                  </div>

                  <div style={styles.stockBox}>
                    📦 {m.boxes || 0} Boxes
                  </div>

                  <div style={styles.stockBox}>
                  💊 Strips per Box: {m.stripsPerBox || 0}
                  </div>

                  <div style={styles.stockBox}>
                  🔁 Remaining Strips: {m.remainingStrips || 0}
                  </div>

                  <div style={styles.priceBox}>
                    <span>{m.boxPrice} EGP /Box - </span>
                    <span>
                      {Number(m.stripPrice || 0).toFixed(2)} EGP/Strip
                    </span>
                  </div>

                  <div style={styles.actions}>
                    <button
                      style={styles.boxBtn}
                      onClick={() => addToCart(m, "box")}
                    >
                      Sell Box
                    </button>

                    <button
                      style={styles.stripBtn}
                      onClick={() => addToCart(m, "strip")}
                    >
                      Sell Strip
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* RIGHT */}
        <div style={styles.right}>
          <div style={styles.cartCard}>
            <h2>🛒 Cart</h2>

            <div style={styles.cartItems}>
              {cart.map((item) => (
                <div key={item.id} style={styles.cartItem}>
                  <div>
                    <h4>{item.name}</h4>
                    <p>{item.type}</p>
                  </div>

                  <div style={styles.cartRight}>
                    {/* QTY */}
                    <div style={styles.qtyBox}>
                      <button
                        onClick={() =>
                          changeQty(item.id, -1)
                        }
                        style={styles.qtyBtn}
                      >
                        -
                      </button>

                      <span>{item.qty}</span>

                      <button
                        onClick={() =>
                          changeQty(item.id, 1)
                        }
                        style={styles.qtyBtn}
                      >
                        +
                      </button>
                    </div>

                    <span>
                      {(item.price * item.qty).toFixed(2)} EGP
                    </span>

                    <button
                      onClick={() => removeItem(item.id)}
                      style={styles.removeBtn}
                    >
                      ✖
                    </button>
                  </div>
                </div>
              ))}
            </div>

            <div style={styles.totalBox}>
              Total: {total.toFixed(2)} EGP
            </div>

<button
  onClick={() => setShowConfirm(true)}
  style={styles.checkoutBtn}
>
  Complete Sale
</button>
{showConfirm && (
  <div style={styles.overlay}>
    <div style={styles.modal}>
      <h3>Confirm Sale</h3>
      <p>Are you sure you want to complete this sale?</p>

      <div style={{ display: "flex", gap: 10, marginTop: 15 }}>
        <button
          onClick={() => {
            checkout();          // 👈 ينفذ البيع الحقيقي
            setShowConfirm(false);
          }}
          style={styles.confirmBtn}
        >
          Confirm
        </button>

        <button
          onClick={() => setShowConfirm(false)} // 👈 Cancel
          style={styles.cancelBtn}
        >
          Cancel
        </button>
      </div>
    </div>
  </div>
)}
          </div>
        </div>
      </div>
    </div>
  );
}

/* STYLES */
const styles = {
  page: { background: "#f1f5f9", minHeight: "100vh" },

  container: {
    display: "grid",
    gridTemplateColumns: "2fr 1fr",
    gap: "20px",
    padding: "20px",
  },

  card: {
    background: "white",
    borderRadius: "18px",
    padding: "20px",
  },

  search: {
    width: "95%",
    padding: "12px",
    borderRadius: "10px",
    border: "1px solid #cbd5e1",
    margin: "15px 0",
  },

  medicineGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit,minmax(250px,1fr))",
    gap: "15px",
  },

  medicineCard: {
    border: "1px solid #e2e8f0",
    borderRadius: "14px",
    padding: "15px",
    animation: "fadeIn 1s ease-in-out",

  },

  actions: { display: "flex", gap: "10px", marginTop: "10px" },

  boxBtn: {
    flex: 1,
    background: "#2563eb",
    color: "white",
    border: "none",
    padding: "10px",
    borderRadius: "8px",
  },

  stripBtn: {
    flex: 1,
    background: "#16a34a",
    color: "white",
    border: "none",
    padding: "10px",
    borderRadius: "8px",
  },

  cartCard: {
  background: "rgba(84, 88, 96, 0.85)",
  backdropFilter: "blur(12px)",
  borderRadius: "24px",
  padding: "20px",
  position: "sticky",
  top: "20px",
  boxShadow: "0 20px 60px rgba(0, 0, 0, 0.12)",
  border: "1px solid rgba(255,255,255,0.3)",
  animation: "fadeIn 1s ease-in-out",
  
  },

cartItem: {
  display: "flex",
  justifyContent: "space-between",
  padding: "12px",
  borderRadius: "14px",
  background: "rgba(255,255,255,0.05)",
  marginBottom: "12px",
  transition: "all 0.3s ease",
  transform: "translateY(0px)",
  animation: "slideUp 0.3s ease",
},

cartItemHover: {
  transform: "scale(1.02)",
  boxShadow: "0 10px 25px rgba(0,0,0,0.1)",
},

  cartRight: {
    display: "flex",
    alignItems: "center",
    gap: "10px",
  },

  qtyBox: {
    display: "flex",
    alignItems: "center",
    gap: "8px",
  },

qtyBtn: {
  padding: "6px 12px",
  border: "none",
  background: "linear-gradient(135deg,#94a3b8,#cbd5e1)",
  borderRadius: "8px",
  cursor: "pointer",
  transition: "0.2s",
},

  removeBtn: {
    background: "#ef4444",
    color: "white",
    border: "none",
    padding: "5px 10px",
    borderRadius: "6px",
  },

  totalBox: {
    marginTop: "20px",
    fontSize: "18px",
    fontWeight: "bold",
  },

checkoutBtn: {
  width: "100%",
  marginTop: "15px",
  background: "linear-gradient(135deg,#3b82f6,#2563eb)",
  color: "white",
  border: "none",
  padding: "14px",
  borderRadius: "12px",
  fontWeight: "bold",
  cursor: "pointer",
  transition: "all 0.2s ease",
},
  categoryTag: {
  display: "inline-block",
  marginTop: "8px",
  padding: "4px 10px",
  borderRadius: "20px",
  fontSize: "12px",
  fontWeight: "bold",
  background: "#dbeafe",
  color: "#1d4ed8",
},
expiry: {
  marginTop: "5px",
  fontSize: "12px",
  fontWeight: "bold",
  color: "#334155",
},

overlay: {
  position: "fixed",
  top: 0,
  left: 0,
  right: 0,
  bottom: 0,
  background: "rgba(0,0,0,0.6)",
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  zIndex: 9999,
},

modal: {
  background: "white",
  padding: 25,
  borderRadius: 14,
  width: 320,
  textAlign: "center",
  animation: "fadeIn 0.3s ease",
},

confirmBtn: {
  flex: 1,
  padding: 10,
  background: "#16a34a",
  color: "white",
  border: "none",
  borderRadius: 8,
  cursor: "pointer",
},

cancelBtn: {
  flex: 1,
  padding: 10,
  background: "#ef4444",
  color: "white",
  border: "none",
  borderRadius: 8,
  cursor: "pointer",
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
  border: "1px solid #cbd5e1",
  outline: "none",
  fontSize: "14px",
  background: "white",
  minWidth: "220px",
},



};
const styleSheet = document.styleSheets[0];


styleSheet.insertRule(`
@keyframes fadeIn {
  from { opacity: 0; transform: translateY(10px); }
  to { opacity: 1; transform: translateY(0); }
}
`, styleSheet.cssRules.length);

styleSheet.insertRule(`
@keyframes slideUp {
  from { opacity: 0; transform: translateY(10px); }
  to { opacity: 1; transform: translateY(0); }
}
`, styleSheet.cssRules.length);


