import React, { useEffect, useState } from "react";
import { API } from "../api";
import {
  Spinner,
  Badge,
  Button,
  Card,
  Dropdown
} from "react-bootstrap";

const OrderList = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(false);

  const fetchOrders = async () => {
    setLoading(true);
    try {
      const res = await API.get("/orders");
      setOrders(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOrders();
    const interval = setInterval(fetchOrders, 5000);
    return () => clearInterval(interval);
  }, []);

  const updateStatus = async (id, status) => {
    try {
      await API.put(`/orders/${id}`, { status });
      setOrders((prev) =>
        prev.map((order) =>
          order.id === id ? { ...order, status } : order
        )
      );
    } catch (err) {
      console.error(err);
    }
  };

  const deleteOrder = async (id) => {
    if (!window.confirm("Delete this order?")) return;
    try {
      await API.delete(`/orders/${id}`);
      setOrders((prev) => prev.filter((o) => o.id !== id));
    } catch (err) {
      console.error(err);
    }
  };

  const badgeColor = (status) => {
    if (status === "Delivered") return "success";
    if (status === "Cancelled") return "danger";
    if (status === "Preparing") return "warning";
    return "secondary";
  };

  const paymentColor = (mode) => {
    if (mode === "UPI") return "info";
    if (mode === "Card") return "primary";
    if (mode === "Cash") return "dark";
    return "secondary";
  };

  return (
    <div className="mt-3">

      {/* ===== Header ===== */}
      <div className="d-flex justify-content-between align-items-center mb-3">
        <div>
          <h5 className="fw-bold mb-0">📦 Orders</h5>
          <small className="text-muted">
            Real-time order tracking
          </small>
        </div>

        <Button
          variant="light"
          className="border rounded-3 shadow-sm"
          onClick={fetchOrders}
        >
          🔄 Refresh
        </Button>
      </div>

      {/* ===== Card ===== */}
      <Card className="border-0 shadow-sm rounded-4">
        <Card.Body className="p-0 position-relative">

          {/* ===== Loader ===== */}
          {loading && (
            <div className="position-absolute w-100 h-100 d-flex justify-content-center align-items-center bg-white bg-opacity-75">
              <Spinner animation="border" variant="dark" />
            </div>
          )}

          <div className="table-responsive">
            <table className="table align-middle mb-0">

              {/* ===== Head ===== */}
              <thead className="bg-light">
                <tr className="text-muted small">
                  <th>ID</th>
                  <th>Customer</th>
                  <th>Address</th>
                  <th>Payment</th>
                  <th>Status</th>
                  <th className="text-center">Actions</th>
                </tr>
              </thead>

              <tbody>
                {orders.length === 0 ? (
                  <tr>
                    <td colSpan="6" className="text-center py-5">
                      <div className="text-muted">
                        <h6>No Orders Yet</h6>
                        <small>New orders will appear here</small>
                      </div>
                    </td>
                  </tr>
                ) : (
                  orders.map((order) => (
                    <tr key={order.id} className="border-top">

                      {/* ID */}
                      <td className="fw-semibold text-dark">
                        #{order.id}
                      </td>

                      {/* Customer + Image */}
                      <td>
                        <div className="d-flex align-items-center gap-3">
                          <img
                            src={order.imageUrl}
                            alt="food"
                            style={{
                              width: "50px",
                              height: "50px",
                              borderRadius: "10px",
                              objectFit: "cover"
                            }}
                          />
                          <div>
                            <div className="fw-semibold">
                              {order.customerName}
                            </div>
                          </div>
                        </div>
                      </td>

                      {/* Address */}
                      <td
                        className="text-muted small"
                        style={{ maxWidth: "220px" }}
                      >
                        {order.address}
                      </td>

                      {/* Payment */}
                      <td>
                        <Badge
                          bg={paymentColor(order.paymentMode)}
                          className="px-3 py-2 rounded-pill"
                        >
                          {order.paymentMode}
                        </Badge>
                      </td>

                      {/* Status */}
                      <td>
                        <Badge
                          bg={badgeColor(order.status)}
                          className="px-3 py-2 rounded-pill"
                        >
                          {order.status}
                        </Badge>
                      </td>

                      {/* Actions (PRO UI) */}
                      <td className="text-center">
                        <Dropdown>
                          <Dropdown.Toggle
                            variant="light"
                            size="sm"
                            className="rounded-3 border"
                          >
                            Actions
                          </Dropdown.Toggle>

                          <Dropdown.Menu className="shadow border-0 rounded-3">
                            <Dropdown.Item
                              onClick={() =>
                                updateStatus(order.id, "Preparing")
                              }
                            >
                              🍳 Mark Preparing
                            </Dropdown.Item>

                            <Dropdown.Item
                              onClick={() =>
                                updateStatus(order.id, "Delivered")
                              }
                            >
                              ✅ Mark Delivered
                            </Dropdown.Item>

                            <Dropdown.Item
                              onClick={() =>
                                updateStatus(order.id, "Cancelled")
                              }
                            >
                              ❌ Cancel Order
                            </Dropdown.Item>

                            <Dropdown.Divider />

                            <Dropdown.Item
                              className="text-danger"
                              onClick={() => deleteOrder(order.id)}
                            >
                              🗑 Delete
                            </Dropdown.Item>
                          </Dropdown.Menu>
                        </Dropdown>
                      </td>

                    </tr>
                  ))
                )}
              </tbody>

            </table>
          </div>
        </Card.Body>
      </Card>
    </div>
  );
};

export default OrderList;