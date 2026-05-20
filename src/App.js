import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
import Admin from "./pages/Admin";
import Sell from "./pages/Sell";
import Sales from "./pages/Sales";
import Alerts from "./pages/Alerts";
import ExpiryAlerts from "./pages/ExpiryAlerts";
import SalesHistory from "./pages/SalesHistory";
import ProtectedRoute from "./components/ProtectedRoute";


export default function App() {
  return (
    <BrowserRouter>
      <Routes>
      
        <Route path="/" element={<Login />} />

        <Route
          path="/admin"
          element={
            <ProtectedRoute role="admin">
              <Admin />
            </ProtectedRoute>
          }
        />

        <Route
          path="/sell"
          element={
            <ProtectedRoute role="cashier">
              <Sell />
            </ProtectedRoute>
          }
          
        />
        <Route
  path="/sales-history"
  element={<SalesHistory />}
/>
<Route path="/alerts" element={<Alerts />} />
<Route path="/expiry-alerts" element={<ExpiryAlerts />} />
        <Route path="/sales" element={<Sales />} />
      </Routes>
    </BrowserRouter>
  );
}
