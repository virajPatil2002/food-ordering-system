import React, { useState } from "react";
import { Container, Row, Col, Form, Button, Card, Alert } from "react-bootstrap";
import { useNavigate } from "react-router-dom";

const Register = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    const existingUser = JSON.parse(localStorage.getItem("registeredUser"));
    if (existingUser && existingUser.email === email) {
      setError("User already registered with this email.");
      setSuccess("");
      return;
    }

    localStorage.setItem("registeredUser", JSON.stringify({ name, email, password }));
    setSuccess("Registration successful! Redirecting to login...");
    setError("");
    setTimeout(() => { navigate("/login"); }, 1500);
  };

  return (
    <div className="register-bg d-flex align-items-center justify-content-center">
      <Container>
        <Row className="justify-content-center align-items-center">

          <Col md={6} className="text-white d-none d-md-block">
            <div className="branding-container">
              <h1 className="fw-bold mb-3">🍔 Food Delivery</h1>
              <p className="opacity-75">
                Join us and explore the best food from top restaurants.
              </p>
            </div>
          </Col>

          <Col md={6} lg={5}>
            <Card className="border-0 shadow-lg rounded-4 p-4 glass-card">

              <div className="text-center mb-4">
                <h4 className="fw-bold mb-1">Create Account 🚀</h4>
                <small className="text-muted">Sign up to start ordering delicious food</small>
              </div>

              {error && <Alert variant="danger" className="rounded-3 py-2 border-0 shadow-sm">{error}</Alert>}
              {success && <Alert variant="success" className="rounded-3 py-2 border-0 shadow-sm">{success}</Alert>}

              <Form onSubmit={handleSubmit}>
                <Form.Group className="mb-3">
                  <Form.Label>Full Name</Form.Label>
                  <Form.Control type="text" placeholder="Enter your full name"
                    value={name} className="rounded-3 input-anim" onChange={(e)=>setName(e.target.value)} required/>
                </Form.Group>

                <Form.Group className="mb-3">
                  <Form.Label>Email Address</Form.Label>
                  <Form.Control type="email" placeholder="Enter your email"
                    value={email} className="rounded-3 input-anim" onChange={(e)=>setEmail(e.target.value)} required/>
                </Form.Group>

                <Form.Group className="mb-4">
                  <Form.Label>Password</Form.Label>
                  <Form.Control type="password" placeholder="Create a strong password"
                    value={password} className="rounded-3 input-anim" onChange={(e)=>setPassword(e.target.value)} required/>
                </Form.Group>

                <Button type="submit" className="w-100 fw-bold py-2 rounded-3 shadow-sm btn-anim" variant="dark">
                  Create Account
                </Button>

                <div className="text-center mt-3 small">
                  <a href="/login" className="link-anim">Already have an account? Login</a>
                </div>
              </Form>
            </Card>
          </Col>

        </Row>
      </Container>

      <style>{`
        .register-bg {
          min-height: 100vh;
          display:flex; align-items:center; justify-content:center;
          background: linear-gradient(135deg, #1f1c2c, #928dab);
        }
        .branding-container {animation: fadeIn 1.2s ease forwards;}
        .glass-card {
          background: rgba(255,255,255,0.85); backdrop-filter: blur(12px);
          border: 1px solid rgba(255,255,255,0.2);
          box-shadow:0 8px 24px rgba(0,0,0,0.2);
          animation: fadeUp 0.6s ease;
        }
        .input-anim{transition: all 0.3s ease;}
        .input-anim:focus{box-shadow:0 0 0 2px rgba(0,0,0,0.1); transform:translateY(-1px);}
        .btn-anim{transition: all 0.3s ease;}
        .btn-anim:hover{transform:translateY(-2px);box-shadow:0 6px 18px rgba(0,0,0,0.2);}
        .link-anim{color:#fff; transition: all 0.3s ease;}
        .link-anim:hover{text-decoration:underline;}
        @keyframes fadeUp{from{opacity:0;transform:translateY(30px);} to{opacity:1;transform:translateY(0);}}
        @keyframes fadeIn{from{opacity:0;} to{opacity:1;}}
      `}</style>
    </div>
  );
};

export default Register;