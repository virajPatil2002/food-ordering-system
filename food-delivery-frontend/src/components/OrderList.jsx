import React, { useEffect, useState } from "react";
import { API } from "../api";
import { Spinner, Badge, Button, Card, Row, Col } from "react-bootstrap";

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
    <div className="container mt-4">
      <h4 className="mb-3">📦 Orders</h4>

      <Card className="shadow-sm border-0 rounded-4">
        <Card.Body className="p-0 position-relative">
          {loading && (
            <div
              className="position-absolute w-100 h-100 d-flex justify-content-center align-items-center bg-white bg-opacity-75 z-10"
              style={{ top: 0, left: 0 }}
            >
              <Spinner animation="border" variant="dark" />
            </div>
          )}

          <div className="table-responsive">
            <table className="table table-hover align-middle mb-0">
              <thead className="table-dark">
                <tr>
                  <th>ID</th>
                  <th>Image</th>
                  <th>Name</th>
                  <th>Address</th>
                  <th>Payment</th>
                  <th>Status</th>
                  <th>Action</th>
                </tr>
              </thead>

              <tbody>
                {orders.length === 0 ? (
                  <tr>
                    <td colSpan="7" className="text-center py-4 text-muted">
                      No Orders Found
                    </td>
                  </tr>
                ) : (
                  orders.map((order) => (
                    <tr key={order.id} className="align-middle">
                      <td>{order.id}</td>
                      <td>
                        <img
                          src={order.imageUrl}
                          alt="food"
                          width="60"
                          height="60"
                          style={{ objectFit: "cover", borderRadius: "8px" }}
                        />
                      </td>
                      <td>{order.customerName}</td>
                      <td>{order.address}</td>
                      <td>
                        <Badge
                          bg={paymentColor(order.paymentMode)}
                          className="px-2 py-1"
                        >
                          {order.paymentMode}
                        </Badge>
                      </td>
                      <td>
                        <Badge
                          bg={badgeColor(order.status)}
                          className="px-2 py-1"
                        >
                          {order.status}
                        </Badge>
                      </td>
                      <td>
                        <div className="d-flex flex-wrap gap-2">
                          <Button
                            size="sm"
                            variant="warning"
                            onClick={() => updateStatus(order.id, "Preparing")}
                          >
                            Preparing
                          </Button>
                          <Button
                            size="sm"
                            variant="success"
                            onClick={() => updateStatus(order.id, "Delivered")}
                          >
                            Delivered
                          </Button>
                          <Button
                            size="sm"
                            variant="danger"
                            onClick={() => updateStatus(order.id, "Cancelled")}
                          >
                            Cancel
                          </Button>
                          <Button
                            size="sm"
                            variant="outline-danger"
                            onClick={() => deleteOrder(order.id)}
                          >
                            Delete
                          </Button>
                        </div>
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
