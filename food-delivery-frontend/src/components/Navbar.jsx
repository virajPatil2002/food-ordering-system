import React from "react";
import { Link } from "react-router-dom";
import { Badge, Dropdown } from "react-bootstrap";
import {
  FaUtensils,
  FaHome,
  FaShoppingCart,
  FaUser,
  FaBoxOpen,
  FaSignOutAlt
} from "react-icons/fa";

const Navbar = ({ cart = [] }) => {
  const user = JSON.parse(localStorage.getItem("user") || "null");

  const totalItems = cart.reduce(
    (acc, item) => acc + (item.quantity || 1),
    0
  );

  const handleUserLogout = () => {
    localStorage.removeItem("user");
    window.location.href = "/";
  };

  return (
    <nav
      className="navbar navbar-expand-lg sticky-top shadow-sm glass-navbar"
    >
      <div className="container">

        {/* 🔥 Brand */}
        <Link
          className="navbar-brand fw-bold fs-4 d-flex align-items-center text-white brand-animate"
          to="/"
        >
          <FaUtensils className="me-2" />
          FoodDelivery
        </Link>

        <div className="collapse navbar-collapse">
          <ul className="navbar-nav ms-auto align-items-center gap-3">

            {/* Home */}
            <li className="nav-item">
              <Link className="nav-link nav-anim" to="/">
                <FaHome /> Home
              </Link>
            </li>

            {/* Cart */}
            <li className="nav-item">
              <Link
                className="nav-link position-relative nav-anim d-flex align-items-center gap-1"
                to="/cart"
              >
                <FaShoppingCart /> Cart
                {totalItems > 0 && (
                  <Badge
                    bg="light"
                    text="dark"
                    pill
                    className="ms-2 cart-badge"
                  >
                    {totalItems}
                  </Badge>
                )}
              </Link>
            </li>

            {/* USER */}
            {!user ? (
              <li className="nav-item">
                <Link className="btn login-btn" to="/login">
                  <FaUser /> Login
                </Link>
              </li>
            ) : (
              <li className="nav-item">
                <Dropdown align="end">
                  <Dropdown.Toggle className="user-btn">
                    <FaUser /> {user.name}
                  </Dropdown.Toggle>

                  <Dropdown.Menu className="shadow border-0 rounded-3 p-2 dropdown-anim">
                    <Dropdown.ItemText>
                      <strong>{user.name}</strong>
                      <br />
                      <small className="text-muted">{user.email}</small>
                    </Dropdown.ItemText>

                    <Dropdown.Divider />

                    <Dropdown.Item as={Link} to="/cart">
                      <FaBoxOpen className="me-2" /> My Orders
                    </Dropdown.Item>

                    <Dropdown.Item
                      onClick={handleUserLogout}
                      className="text-danger"
                    >
                      <FaSignOutAlt className="me-2" /> Logout
                    </Dropdown.Item>
                  </Dropdown.Menu>
                </Dropdown>
              </li>
            )}

          </ul>
        </div>
      </div>

      {/* 🔥 PROFESSIONAL UI STYLES */}
      <style>{`

        /* ===== Glass Navbar ===== */
        .glass-navbar {
          background: rgba(0, 0, 0, 0.7);
          backdrop-filter: blur(10px);
          padding: 12px 0;
        }

        /* ===== Brand Animation ===== */
        .brand-animate {
          transition: transform 0.3s ease;
        }
        .brand-animate:hover {
          transform: scale(1.05);
        }

        /* ===== Nav Links ===== */
        .nav-anim {
          color: #fff !important;
          font-weight: 500;
          display: flex;
          align-items: center;
          gap: 6px;
          transition: all 0.3s ease;
          position: relative;
        }

        .nav-anim::after {
          content: "";
          position: absolute;
          bottom: -4px;
          left: 0;
          width: 0%;
          height: 2px;
          background: #ff7eb3;
          transition: width 0.3s ease;
        }

        .nav-anim:hover::after {
          width: 100%;
        }

        .nav-anim:hover {
          color: #ffccd5 !important;
          transform: translateY(-2px);
        }

        /* ===== Cart Badge Animation ===== */
        .cart-badge {
          animation: pop 0.3s ease;
        }

        @keyframes pop {
          0% { transform: scale(0.7); }
          100% { transform: scale(1); }
        }

        /* ===== Login Button ===== */
        .login-btn {
          background: white;
          color: black;
          font-weight: 600;
          padding: 6px 14px;
          border-radius: 20px;
          display: flex;
          align-items: center;
          gap: 6px;
          transition: all 0.3s ease;
        }

        .login-btn:hover {
          transform: translateY(-2px);
          box-shadow: 0 4px 12px rgba(0,0,0,0.2);
        }

        /* ===== User Button ===== */
        .user-btn {
          background: white !important;
          border: none !important;
          color: black !important;
          font-weight: 600;
          border-radius: 20px !important;
          padding: 6px 14px !important;
          display: flex;
          align-items: center;
          gap: 6px;
          transition: all 0.3s ease;
        }

        .user-btn:hover {
          transform: translateY(-2px);
          box-shadow: 0 4px 12px rgba(0,0,0,0.2);
        }

        /* ===== Dropdown Animation ===== */
        .dropdown-anim {
          animation: fadeIn 0.2s ease;
        }

        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

      `}</style>
    </nav>
  );
};

export default Navbar;