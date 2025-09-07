import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Dashboard from "./pages/Dashboard";
import UserManagementPage from "./pages/UserManagementPage";
import VendorManagementPage from "./pages/VendorManagementPage";
import OrderAnalytics from "./pages/OrderAnalytics";
import PaymentManagement from "./pages/PaymentManagement";
import Permissions from "./pages/Permissions";
import Settings from "./pages/Settings";
import Login from "./pages/Login";
import NotificationsPage from "./pages/Notifications";
import "./App.css";

function App() {
  return (
    <Router>
      <div className="App">
        <Routes>
          <Route path="/" element={<Login />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/user-management" element={<UserManagementPage />} />
          <Route path="/vendor-management" element={<VendorManagementPage />} />
          <Route path="/order-analytics" element={<OrderAnalytics />} />
          <Route path="/payment-management" element={<PaymentManagement />} />
          <Route path="/notifications" element={<NotificationsPage />}/>
          <Route path="/permissions" element={<Permissions />} />
          <Route path="/settings" element={<Settings />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
