import React, { useState } from "react";
import { API } from "../api";
import { Card, Form, Button, Row, Col, Image, Alert } from "react-bootstrap";

const FoodForm = ({ onSave }) => {
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [price, setPrice] = useState("");
  const [imageUrl, setImageUrl] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!name || !description || !price || !imageUrl) {
      setError("All fields are required!");
      return;
    }
    try {
      await API.post("/foods", { name, description, price, imageUrl });
      setName("");
      setDescription("");
      setPrice("");
      setImageUrl("");
      setError("");
      onSave();
    } catch (err) {
      console.error(err);
      setError("Failed to save food. Try again.");
    }
  };

  return (
    <Card className="shadow-sm rounded-4 p-4 mb-4">
      <h5 className="mb-3 fw-bold">🍽 Add New Food</h5>
      {error && <Alert variant="danger">{error}</Alert>}

      <Form onSubmit={handleSubmit}>
        <Row className="mb-3">
          <Col md={6}>
            <Form.Floating className="mb-3">
              <Form.Control
                id="foodName"
                type="text"
                placeholder="Name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
              <label htmlFor="foodName">Name</label>
            </Form.Floating>
          </Col>

          <Col md={6}>
            <Form.Floating className="mb-3">
              <Form.Control
                id="foodPrice"
                type="number"
                placeholder="Price"
                value={price}
                onChange={(e) => setPrice(e.target.value)}
                required
              />
              <label htmlFor="foodPrice">Price ($)</label>
            </Form.Floating>
          </Col>
        </Row>

        <Form.Floating className="mb-3">
          <Form.Control
            id="foodDescription"
            type="text"
            placeholder="Description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            required
          />
          <label htmlFor="foodDescription">Description</label>
        </Form.Floating>

        <Form.Floating className="mb-3">
          <Form.Control
            id="foodImage"
            type="text"
            placeholder="Image URL"
            value={imageUrl}
            onChange={(e) => setImageUrl(e.target.value)}
            required
          />
          <label htmlFor="foodImage">Image URL</label>
        </Form.Floating>

        {imageUrl && (
          <div className="mb-3 text-center">
            <Image
              src={imageUrl}
              alt="Preview"
              rounded
              style={{ maxHeight: "150px", objectFit: "cover" }}
            />
          </div>
        )}

        <Button type="submit" variant="dark" className="w-100 fw-bold">
          Add Food
        </Button>
      </Form>
    </Card>
  );
};

export default FoodForm;
