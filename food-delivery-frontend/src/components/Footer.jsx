import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import { FaFacebook, FaInstagram, FaTwitter, FaMapMarkerAlt, FaPhone, FaEnvelope } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="footer-section text-white pt-5 pb-3 mt-5">
      <Container>
        <Row>

          {/* Brand Section */}
          <Col md={3} className="mb-4">
            <h4 className="fw-bold text-warning">Foodie</h4>
            <p>
              Delicious food delivered fast at your doorstep. Fresh meals,
              quick delivery, and great taste every day.
            </p>
          </Col>

          {/* Quick Links */}
          <Col md={3} className="mb-4">
            <h5 className="fw-bold">Quick Links</h5>
            <ul className="list-unstyled footer-links">
              <li>Home</li>
              <li>Menu</li>
              <li>Offers</li>
              <li>Contact</li>
            </ul>
          </Col>

          {/* Contact Info */}
          <Col md={3} className="mb-4">
            <h5 className="fw-bold">Contact</h5>
            <p><FaMapMarkerAlt className="me-2 text-warning" /> Pune, Maharashtra</p>
            <p><FaPhone className="me-2 text-warning" /> +91 7057101662</p>
            <p><FaEnvelope className="me-2 text-warning" /> virajp534@gmail.com</p>
          </Col>

          {/* Map + Social Media */}
          <Col md={3} className="mb-4">
            <h5 className="fw-bold">Our Location</h5>

            <iframe
              src="https://www.google.com/maps?q=Pune,Maharashtra&output=embed"
              width="100%"
              height="120"
              style={{ border: 0, borderRadius: "10px" }}
              loading="lazy"
              title="Pune Location"
            ></iframe>

            <div className="social-icons mt-3">
              <FaFacebook />
              <FaInstagram />
              <FaTwitter />
            </div>
          </Col>

        </Row>

        <hr className="border-light" />

        <p className="text-center mb-0">
          © 2026 Foodie. All rights reserved.
        </p>
      </Container>

      {/* CSS */}
      <style>{`
        .footer-section {
          background: linear-gradient(135deg, #1f1f1f, #000);
        }

        .footer-links li {
          margin-bottom: 8px;
          cursor: pointer;
          transition: color 0.3s ease;
        }

        .footer-links li:hover {
          color: #ffc107;
        }

        .social-icons svg {
          font-size: 22px;
          margin-right: 15px;
          cursor: pointer;
          transition: transform 0.3s ease, color 0.3s ease;
        }

        .social-icons svg:hover {
          transform: scale(1.3);
          color: #ffc107;
        }
      `}</style>
    </footer>
  );
};

export default Footer;