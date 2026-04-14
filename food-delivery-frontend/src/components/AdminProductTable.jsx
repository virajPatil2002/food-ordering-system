import React, { useEffect, useState, useMemo } from "react";
import { API } from "../api";
import { Table, Button, Modal, Form, Card, Row, Col, Badge, Spinner } from "react-bootstrap";

const AdminProductTable = ({ refresh, onRefresh }) => {
  const [foods, setFoods] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [editFood, setEditFood] = useState(null);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(false);

  // ===== Fetch foods & real-time update every 8 seconds =====
  useEffect(() => {
    fetchFoods();
    const interval = setInterval(fetchFoods, 8000);
    return () => clearInterval(interval);
  }, [refresh]);

  const fetchFoods = async () => {
    setLoading(true);
    try {
      const res = await API.get("/foods");
      setFoods(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  // ===== Filter foods based on search (name or category) =====
  const filteredFoods = useMemo(() => {
    if (!search.trim()) return foods;
    const term = search.toLowerCase();
    return foods.filter(
      f =>
        (f.name && f.name.toLowerCase().includes(term)) ||
        (f.category && f.category.toLowerCase().includes(term))
    );
  }, [foods, search]);

  // ===== Highlight search term in text =====
  const highlightText = (text) => {
    if (!search.trim() || !text) return text;
    const regex = new RegExp(`(${search})`, "gi");
    return text.split(regex).map((part, i) =>
      regex.test(part) ? <mark key={i}>{part}</mark> : part
    );
  };

  // ===== Dashboard stats =====
  const totalProducts = foods.length;
  const totalCategories = [...new Set(foods.map(f => f.category))].length;
  const avgPrice =
    foods.length > 0
      ? (foods.reduce((sum, f) => sum + Number(f.price), 0) / foods.length).toFixed(2)
      : 0;

  // ===== CRUD Handlers =====
  const handleDelete = async (id) => {
    if (!window.confirm("Delete this product?")) return;
    try {
      await API.delete(`/foods/${id}`);
      onRefresh();
    } catch (err) {
      console.error(err);
    }
  };

  const handleEdit = (food) => {
    setEditFood(food);
    setShowModal(true);
  };

  const handleUpdate = async () => {
    try {
      await API.put(`/foods/${editFood.id}`, editFood);
      setShowModal(false);
      onRefresh();
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <>
      {/* ===== Dashboard Stats ===== */}
      <Row className="mt-4 mb-4 g-3">
        {[{
          title: "Total Products",
          value: totalProducts
        }, {
          title: "Categories",
          value: totalCategories
        }, {
          title: "Average Price",
          value: `$${avgPrice}`,
          textSuccess: true
        }].map((card, idx) => (
          <Col md={4} key={idx}>
            <Card className="shadow-sm border-0 rounded-4 h-100 hover-scale">
              <Card.Body>
                <h6 className="text-muted">{card.title}</h6>
                <h3 className={`fw-bold ${card.textSuccess ? 'text-success' : ''}`}>
                  {card.value}
                </h3>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>

      {/* ===== Header + Search ===== */}
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h4 className="fw-bold mb-0">📦 Product Management</h4>
        <Form.Control
          type="text"
          placeholder="Search product or category..."
          style={{ width: "280px" }}
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {/* ===== Table ===== */}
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
          <Table hover responsive className="align-middle mb-0">
            <thead className="bg-light">
              <tr>
                <th className="ps-4 ">Product</th>
                <th>Category</th>
                <th>Price</th>
                <th>Status</th>
                <th className="text-center">Actions</th>
              </tr>
            </thead>

            <tbody>
              {filteredFoods.map((food) => (
                <tr key={food.id} className="hover-shadow">
                  <td className="ps-4 d-flex align-items-center gap-3">
                    <img
                      src={food.imageUrl || "https://via.placeholder.com/60"}
                      alt={food.name}
                      style={{ width: "55px", height: "55px", objectFit: "cover", borderRadius: "12px" }}
                    />
                    <div>
                      <div className="fw-semibold">{highlightText(food.name)}</div>
                      <small className="text-muted">ID: {food.id}</small>
                    </div>
                  </td>

                  <td>
                    <Badge bg="secondary" className="px-3 py-2">
                      {highlightText(food.category)}
                    </Badge>
                  </td>

                  <td className="fw-bold text-success">${food.price}</td>

                  <td>
                    <Badge bg="success" className="px-3 py-2">Active</Badge>
                  </td>

                  <td className="text-center">
                    <Button
                      size="sm"
                      variant="outline-dark"
                      className="me-2 rounded-pill px-3"
                      onClick={() => handleEdit(food)}
                    >
                      Edit
                    </Button>
                    <Button
                      size="sm"
                      variant="outline-danger"
                      className="rounded-pill px-3"
                      onClick={() => handleDelete(food.id)}
                    >
                      Delete
                    </Button>
                  </td>
                </tr>
              ))}
              {filteredFoods.length === 0 && (
                <tr>
                  <td colSpan="5" className="text-center py-5 text-muted">
                    No products found.
                  </td>
                </tr>
              )}
            </tbody>
          </Table>
        </Card.Body>
      </Card>

      {/* ===== Edit Modal ===== */}
      <Modal show={showModal} onHide={() => setShowModal(false)} centered>
        <Modal.Header closeButton className="border-0">
          <Modal.Title className="fw-bold">✏ Edit Product</Modal.Title>
        </Modal.Header>

        <Modal.Body>
          {editFood && (
            <Form>
              {["name", "category", "price", "imageUrl"].map((field, idx) => (
                <Form.Group className="mb-3" key={idx}>
                  <Form.Label>{field.charAt(0).toUpperCase() + field.slice(1)}</Form.Label>
                  <Form.Control
                    type={field === "price" ? "number" : "text"}
                    value={editFood[field]}
                    onChange={(e) =>
                      setEditFood({ ...editFood, [field]: e.target.value })
                    }
                  />
                </Form.Group>
              ))}
            </Form>
          )}
        </Modal.Body>

        <Modal.Footer className="border-0">
          <Button variant="light" className="rounded-pill px-4" onClick={() => setShowModal(false)}>Cancel</Button>
          <Button variant="dark" className="rounded-pill px-4" onClick={handleUpdate}>Update</Button>
        </Modal.Footer>
      </Modal>
    </>
  );
};

export default AdminProductTable;
