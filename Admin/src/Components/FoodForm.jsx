import React, { useState } from "react";
import { API } from "../api";
import { Card, Form, Button, Row, Col, Image, Alert, Spinner } from "react-bootstrap";

const FoodForm = ({ onSave }) => {
  const [formData, setFormData] = useState({
    name: "",
    description: "",
    price: "",
    imageUrl: ""
  });

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const { name, description, price, imageUrl } = formData;

    if (!name || !description || !price || !imageUrl) {
      setError("All fields are required!");
      return;
    }

    try {
      setLoading(true);

      await API.post("/foods", {
        name,
        description,
        price: parseFloat(price), // ✅ important
        imageUrl
      });

      // Reset form
      setFormData({
        name: "",
        description: "",
        price: "",
        imageUrl: ""
      });

      setError("");
      onSave(); // refresh list
    } catch (err) {
      console.error(err);
      setError("Failed to save food. Check backend or API URL.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Card className="shadow-sm rounded-4 p-4 mb-4">
      <h5 className="mb-3 fw-bold">🍽 Add New Food</h5>

      {error && <Alert variant="danger">{error}</Alert>}

      <Form onSubmit={handleSubmit}>
        <Row className="mb-3">
          <Col md={6}>
            <Form.Floating>
              <Form.Control
                name="name"
                type="text"
                placeholder="Name"
                value={formData.name}
                onChange={handleChange}
              />
              <label>Name</label>
            </Form.Floating>
          </Col>

          <Col md={6}>
            <Form.Floating>
              <Form.Control
                name="price"
                type="number"
                placeholder="Price"
                value={formData.price}
                onChange={handleChange}
              />
              <label>Price</label>
            </Form.Floating>
          </Col>
        </Row>

        <Form.Floating className="mb-3">
          <Form.Control
            name="description"
            type="text"
            placeholder="Description"
            value={formData.description}
            onChange={handleChange}
          />
          <label>Description</label>
        </Form.Floating>

        <Form.Floating className="mb-3">
          <Form.Control
            name="imageUrl"
            type="text"
            placeholder="Image URL"
            value={formData.imageUrl}
            onChange={handleChange}
          />
          <label>Image URL</label>
        </Form.Floating>

        {formData.imageUrl && (
          <div className="mb-3 text-center">
            <Image
              src={formData.imageUrl}
              alt="Preview"
              rounded
              style={{ maxHeight: "150px", objectFit: "cover" }}
            />
          </div>
        )}

        <Button type="submit" variant="dark" className="w-100 fw-bold" disabled={loading}>
          {loading ? <Spinner size="sm" /> : "Add Food"}
        </Button>
      </Form>
    </Card>
  );
};

export default FoodForm;