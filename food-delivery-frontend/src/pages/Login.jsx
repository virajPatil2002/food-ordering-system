import React, { useState } from "react";
import { Container, Row, Col, Form, Button, Card, Alert } from "react-bootstrap";
import { useNavigate } from "react-router-dom";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    const registeredUser = JSON.parse(localStorage.getItem("registeredUser"));
    if (!registeredUser) {
      setError("You must register before logging in.");
      return;
    }
    if (registeredUser.email === email && registeredUser.password === password) {
      localStorage.setItem(
        "user",
        JSON.stringify({ name: registeredUser.name, email: registeredUser.email })
      );
      navigate("/");
    } else {
      setError("Invalid email or password.");
    }
  };

  return (
    <div className="login-bg d-flex align-items-center justify-content-center">
      <Container>
        <Row className="justify-content-center align-items-center">

          {/* Branding */}
          <Col md={6} className="text-white d-none d-md-block">
            <div className="branding-container">
              <h1 className="branding-title">🍔 Welcome to Viraj FastFood Cafe</h1>
              <p className="branding-subtitle">
                Delicious food, lightning-fast delivery, and the taste you love.
              </p>
            </div>
          </Col>

          {/* Login Card */}
          <Col md={6} lg={5}>
            <Card className="border-0 shadow-lg rounded-4 p-4 glass-card">
              <div className="text-center mb-4">
                <h4 className="fw-bold mb-1">Welcome Back 👋</h4>
                <small className="text-muted">Login to continue your food journey</small>
              </div>

              {error && (
                <Alert variant="danger" className="rounded-3 py-2 border-0 shadow-sm">{error}</Alert>
              )}

              <Form onSubmit={handleSubmit}>
                <Form.Group className="mb-3">
                  <Form.Label>Email Address</Form.Label>
                  <Form.Control
                    type="email"
                    placeholder="Enter your email"
                    value={email}
                    className="rounded-3 input-anim"
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                </Form.Group>

                <Form.Group className="mb-4">
                  <Form.Label>Password</Form.Label>
                  <Form.Control
                    type="password"
                    placeholder="Enter password"
                    value={password}
                    className="rounded-3 input-anim"
                    onChange={(e) => setPassword(e.target.value)}
                    required
                  />
                </Form.Group>

                <Button type="submit" className="w-100 fw-bold py-2 rounded-3 btn-anim" variant="dark">
                  Login
                </Button>

                <div className="text-center mt-3 small">
                  <a href="/register" className="link-anim">Don't have an account? Register</a>
                </div>
              </Form>
            </Card>
          </Col>

        </Row>
      </Container>

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Poppins:wght@600;700&display=swap');

        .login-bg {
          min-height: 100vh;
          display: flex;
          align-items: center;
          justify-content: center;
          background: linear-gradient(135deg, #1f1c2c, #928dab);
        }

        .branding-container { 
          font-family: 'Poppins', sans-serif;
          animation: fadeIn 1.2s ease forwards;
        }
        .branding-title {
          font-size: 2.5rem;
          font-weight: 700;
          color: #fff;
          animation: slideUp 1s ease forwards;
        }
        .branding-subtitle {
          font-size: 1.1rem;
          color: #f8f8f8;
          margin-top: 1rem;
          line-height: 1.6;
          animation: fadeInText 1s 0.5s forwards;
          opacity: 0;
        }

        .glass-card {
          background: rgba(255, 255, 255, 0.85);
          backdrop-filter: blur(12px);
          border: 1px solid rgba(255,255,255,0.2);
          box-shadow: 0 8px 24px rgba(0,0,0,0.2);
          animation: fadeUp 0.6s ease;
        }

        .input-anim {
          transition: all 0.3s ease;
        }
        .input-anim:focus {
          box-shadow: 0 0 0 2px rgba(0,0,0,0.1);
          transform: translateY(-1px);
        }

        .btn-anim {
          transition: all 0.3s ease;
        }
        .btn-anim:hover {
          transform: translateY(-2px);
          box-shadow: 0 6px 18px rgba(0,0,0,0.2);
        }

        .link-anim {
          color: #fff;
          transition: all 0.3s ease;
        }
        .link-anim:hover {
          text-decoration: underline;
        }

        /* Animations */
        @keyframes fadeUp {
          from {opacity:0; transform: translateY(30px);}
          to {opacity:1; transform: translateY(0);}
        }
        @keyframes fadeIn {from{opacity:0} to{opacity:1}}
        @keyframes slideUp {from{transform:translateY(20px);opacity:0} to{transform:translateY(0);opacity:1}}
        @keyframes fadeInText {from{opacity:0} to{opacity:1}}
      `}</style>
    </div>
  );
};

export default Login;