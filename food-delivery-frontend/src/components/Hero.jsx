import React from "react";
import { Container, Row, Col, Button } from "react-bootstrap";
import heroImg from "../assets/hero.jpg";

const Hero = () => (
  <div className="bg-primary text-white py-5 hero-section">
    <Container>
      <Row className="align-items-center">
        <Col md={6}>
          <h1 className="display-4 fw-bold">Delicious Food Delivered To You</h1>
          <p className="lead">
            Explore our menu and order your favorite meals online. Fast, fresh, and tasty!
          </p>
          <Button variant="light" size="lg">Order Now</Button>
        </Col>
        <Col md={6}>
          <img src={heroImg} alt="Delicious food" className="img-fluid rounded" />
        </Col>
      </Row>
    </Container>
  </div>
);

export default Hero;
