import React, { useEffect, useState } from "react";
import Navbar from "../components/Navbar";

export default function ExpiryAlerts() {
  const [expiringMedicines, setExpiringMedicines] = useState([]);

  useEffect(() => {
    const products =
      JSON.parse(localStorage.getItem("pharmacy_products")) || [];

    const today = new Date();

    const filtered = products.filter((m) => {
      if (!m.expiryDate) return false;

      const expiry = new Date(m.expiryDate);

      const diffDays = Math.ceil(
        (expiry - today) / (1000 * 60 * 60 * 24)
      );

      return diffDays >= 0 && diffDays <= 30;
    });

    // ترتيب حسب الأقرب في تاريخ الصلاحية
    filtered.sort(
      (a, b) =>
        new Date(a.expiryDate) - new Date(b.expiryDate)
    );

    setExpiringMedicines(filtered);
  }, []);

  const getRemainingDays = (expiryDate) => {
    const today = new Date();
    const expiry = new Date(expiryDate);

    return Math.ceil(
      (expiry - today) / (1000 * 60 * 60 * 24)
    );
  };

  return (
    <div style={{ background: "#f8fafc", minHeight: "100vh" }}>
      <Navbar />

      <div style={{ padding: "25px" }}>
        <h1>⏳ Expiry Alerts</h1>

        {expiringMedicines.length === 0 ? (
          <p>No medicines expiring within 30 days.</p>
        ) : (
          <table
            style={{
              width: "100%",
              background: "white",
              borderCollapse: "collapse",
              marginTop: "20px",
            }}
          >
            <thead>
              <tr>
                <th style={th}>Medicine</th>
                <th style={th}>Category</th>
                <th style={th}>Expiry Date</th>
                <th style={th}>Days Left</th>
              </tr>
            </thead>

            <tbody>
              {expiringMedicines.map((m) => (
                <tr key={m.id}>
                  <td style={td}>{m.name}</td>
                  <td style={td}>{m.category}</td>
                  <td style={td}>
                    {new Date(m.expiryDate).toLocaleDateString(
                      "en-GB"
                    )}
                  </td>
                  <td
                    style={{
                      ...td,
                      fontWeight: "bold",
                      color:
                        getRemainingDays(m.expiryDate) <= 7
                          ? "red"
                          : "orange",
                    }}
                  >
                    {getRemainingDays(m.expiryDate)} days
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}

const th = {
  padding: "12px",
  border: "1px solid #ddd",
  background: "#f1f5f9",
};

const td = {
  padding: "12px",
  border: "1px solid #ddd",
  textAlign: "center",
};