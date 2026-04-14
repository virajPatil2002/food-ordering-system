import { Routes, Route, Navigate } from "react-router-dom";

import FoodForm from "./Components/FoodForm";
import AdminDashboard from "./Components/AdminDashboard";
import AdminProductTable from "./Components/AdminProductTable";
import OrderList from "./Components/OrderList";
import AdminLogin from "./pages/AdminLogin";
import ProtectedRoute from "./Components/ProtectedRoute";

const AdminRoutes = () => {
  return (
    <Routes>
      {/* ✅ Default route → Login */}
      <Route path="/" element={<Navigate to="/login" />} />

      {/* ✅ Login page */}
      <Route path="/login" element={<AdminLogin />} />

      {/* ✅ Protected Routes */}
      <Route
        path="/admin"
        element={
          <ProtectedRoute>
            <AdminDashboard />
          </ProtectedRoute>
        }
      />

      <Route
        path="/admin/add-product"
        element={
          <ProtectedRoute>
            <FoodForm />
          </ProtectedRoute>
        }
      />

      <Route
        path="/admin/products"
        element={
          <ProtectedRoute>
            <AdminProductTable />
          </ProtectedRoute>
        }
      />

      <Route
        path="/admin/orders"
        element={
          <ProtectedRoute>
            <OrderList />
          </ProtectedRoute>
        }
      />
    </Routes>
  );
};

export default AdminRoutes;