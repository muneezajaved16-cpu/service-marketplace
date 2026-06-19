

import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Services from "./pages/Services";
import Dashboard from "./pages/Dashboard";

import CustomerDashboard from "./pages/CustomerDashboard";
import ProviderDashboard from "./pages/ProviderDashboard";
import AdminDashboard from "./pages/AdminDashboard";

import ProviderProfile from "./pages/ProviderProfile";
import ServiceDetails from "./pages/ServiceDetails";
import RequestService from "./pages/RequestService";
import AddService from "./pages/AddService";

function App() {
  return (
    <BrowserRouter>

      <Navbar />

      <Routes>

        {/* Authentication */}
        <Route path="/" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* Main Pages */}
        <Route path="/home" element={<Home />} />
        <Route path="/services" element={<Services />} />
        <Route path="/service-details" element={<ServiceDetails />} />

        {/* Request Service */}
        <Route
          path="/request-service"
          element={<RequestService />}
        />

        {/* Add Service */}
        <Route
          path="/add-service"
          element={<AddService />}
        />

        {/* Common Dashboard */}
        <Route
          path="/dashboard"
          element={<Dashboard />}
        />

        {/* Customer */}
        <Route
          path="/customer-dashboard"
          element={<CustomerDashboard />}
        />

        {/* Provider */}
        <Route
          path="/provider-dashboard"
          element={<ProviderDashboard />}
        />

        <Route
          path="/provider-profile"
          element={<ProviderProfile />}
        />

        {/* Admin */}
        <Route
          path="/admin-dashboard"
          element={<AdminDashboard />}
        />

      </Routes>

      <Footer />

    </BrowserRouter>
  );
}

export default App;