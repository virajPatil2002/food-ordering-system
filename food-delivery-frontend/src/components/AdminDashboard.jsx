import React from "react";
import FoodForm from "./FoodForm";
import OrderList from "./OrderList";
import AdminProductTable from "./AdminProductTable";

const AdminDashboard = () => {
  const [refresh, setRefresh] = React.useState(false);

  const handleRefresh = () => setRefresh(!refresh);

  return (
    <div className="container mt-4">
      <h2 className="fw-bold mb-4">Admin Dashboard</h2>

      {/* Add Product Form */}
      <FoodForm onSave={handleRefresh} />

      {/* Product Table */}
      <AdminProductTable refresh={refresh} onRefresh={handleRefresh} />

      {/* Orders */}
      <OrderList />
    </div>
  );
};

export default AdminDashboard;
