import { useState } from "react";
import {
  Container,
  Row,
  Col,
  Card,
  Navbar,
  Nav,
  Dropdown
} from "react-bootstrap";
import { useNavigate } from "react-router-dom";

import FoodForm from "./FoodForm";
import OrderList from "./OrderList";
import AdminProductTable from "./AdminProductTable";

const AdminDashboard = () => {
  const [refresh, setRefresh] = useState(false);
  const navigate = useNavigate();

  const handleRefresh = () => {
    setRefresh((prev) => !prev);
  };

  const admin = {
    firstName: "Viraj",
    lastName: "Patil",
  };

  const initials = `${admin.firstName[0]}${admin.lastName[0]}`;

  const handleLogout = () => {
    localStorage.removeItem("isAdmin");
    navigate("/login");
  };

  return (
    <div style={{ background: "#f5f7fb", minHeight: "100vh" }}>
      
      {/* 🔥 Top Navbar */}
      <Navbar bg="white" className="px-4 shadow-sm border-bottom">
        <Navbar.Brand className="fw-bold text-dark">
          🍔 Food Admin
        </Navbar.Brand>

        <Nav className="ms-auto align-items-center">
          <span className="text-dark me-3 fw-semibold">
            {admin.firstName} {admin.lastName}
          </span>

          <Dropdown align="end">
            <Dropdown.Toggle
              variant="light"
              className="rounded-circle d-flex align-items-center justify-content-center border"
              style={{
                width: "40px",
                height: "40px",
                fontWeight: "bold",
              }}
            >
              {initials}
            </Dropdown.Toggle>

            <Dropdown.Menu className="shadow border-0 rounded-3">
              <Dropdown.ItemText className="fw-semibold">
                {admin.firstName} {admin.lastName}
              </Dropdown.ItemText>
              <Dropdown.Divider />
              <Dropdown.Item onClick={handleLogout}>
                Logout
              </Dropdown.Item>
            </Dropdown.Menu>
          </Dropdown>
        </Nav>
      </Navbar>

      {/* 🔥 Main Layout */}
      <Container fluid className="mt-4 px-4">

        {/* Header */}
        <div className="mb-4">
          <h3 className="fw-bold mb-1">Dashboard</h3>
          <p className="text-muted mb-0">
            Manage products and track orders easily
          </p>
        </div>

        <Row className="g-4">
          
          {/* LEFT SIDE - ADD PRODUCT */}
          <Col lg={4}>
            <Card className="border-0 shadow-sm rounded-4 p-3 h-100">
              <h6 className="fw-semibold mb-3 text-dark">
                Add New Product
              </h6>
              <FoodForm onSave={handleRefresh} />
            </Card>
          </Col>

          {/* RIGHT SIDE - PRODUCTS */}
          <Col lg={8}>
            <Card className="border-0 shadow-sm rounded-4 p-3 h-100">
              <div className="d-flex justify-content-between align-items-center mb-3">
                <h6 className="fw-semibold mb-0">Product List</h6>
              </div>

              <AdminProductTable
                refresh={refresh}
                onRefresh={handleRefresh}
              />
            </Card>
          </Col>

          {/* ORDERS */}
          <Col lg={12}>
            <Card className="border-0 shadow-sm rounded-4 p-3">
              <h6 className="fw-semibold mb-3">Orders</h6>
              <OrderList />
            </Card>
          </Col>
        </Row>
      </Container>
    </div>
  );
};

export default AdminDashboard;