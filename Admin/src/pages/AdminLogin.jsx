import React, { useState } from "react";
import { Container, Row, Col, Form, Button, Card } from "react-bootstrap";
import { useNavigate } from "react-router-dom";

const AdminLogin = () => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Admin login:", { username, password });

    localStorage.setItem("isAdmin", "true");
    navigate("/admin");
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "linear-gradient(135deg, #667eea, #764ba2)",
        display: "flex",
        alignItems: "center",
      }}
    >
      <Container>
        <Row className="align-items-center">

          {/* 🔥 LEFT SIDE (Branding Section) */}
          <Col md={6} className="text-white d-none d-md-block">
            <div>
              <h1 className="fw-bold mb-3">🍔 Food Admin Panel</h1>
              <p style={{ opacity: 0.9 }}>
                Manage your products, track orders, and grow your food business
                with a powerful admin dashboard.
              </p>
            </div>
          </Col>

          {/* 🔥 RIGHT SIDE (Login Card) */}
          <Col md={6} lg={5} className="mx-auto">
            <Card
              className="p-4 border-0 shadow-lg rounded-4"
              style={{
                background: "rgba(255,255,255,0.95)",
                backdropFilter: "blur(10px)",
              }}
            >
              <div className="text-center mb-4">
                <h4 className="fw-bold mb-1">Welcome Back 👋</h4>
                <p className="text-muted small mb-0">
                  Please login to your admin account
                </p>
              </div>

              <Form onSubmit={handleSubmit}>

                <Form.Group className="mb-3">
                  <Form.Label className="fw-semibold small">
                    Username
                  </Form.Label>
                  <Form.Control
                    type="text"
                    placeholder="Enter your username"
                    value={username}
                    className="rounded-3"
                    onChange={(e) => setUsername(e.target.value)}
                    required
                  />
                </Form.Group>

                <Form.Group className="mb-4">
                  <Form.Label className="fw-semibold small">
                    Password
                  </Form.Label>
                  <Form.Control
                    type="password"
                    placeholder="Enter your password"
                    value={password}
                    className="rounded-3"
                    onChange={(e) => setPassword(e.target.value)}
                    required
                  />
                </Form.Group>

                <Button
                  variant="dark"
                  type="submit"
                  className="w-100 fw-bold py-2 rounded-3 shadow-sm"
                  style={{ letterSpacing: "0.5px" }}
                >
                  Login to Dashboard
                </Button>
              </Form>

              <div className="mt-4 text-center text-muted small">
                © 2026 Food Admin Panel
              </div>
            </Card>
          </Col>
        </Row>
      </Container>
    </div>
  );
};

export default AdminLogin;