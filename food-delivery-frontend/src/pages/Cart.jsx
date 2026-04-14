import React from "react";
import { useNavigate } from "react-router-dom";

const Cart = ({ cart, removeFromCart, increaseQty, decreaseQty }) => {
  const navigate = useNavigate();

  const total = cart.reduce(
    (acc, item) => acc + parseFloat(item.price) * item.quantity,
    0
  );

  const handleCheckout = () => {
    if (cart.length === 0) return;
    // Redirect to Payment.jsx and pass cart items
    navigate("/payment", { state: { cart } });
  };

  return (
    <div className="container mt-5 mb-5">

      {/* Header */}
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2 className="fw-bold mb-0">🛒 Shopping Cart</h2>
        <span className="badge bg-dark px-3 py-2">
          {cart.length} Items
        </span>
      </div>

      {cart.length === 0 ? (
        <div className="text-center p-5 bg-light rounded-4 shadow-sm">
          <h4 className="fw-bold">Your cart is empty</h4>
        </div>
      ) : (

        <div className="row g-4">

          {/* LEFT SIDE – CART ITEMS */}
          <div className="col-lg-8">
            <div className="card border-0 shadow-sm rounded-4">
              <div className="card-body p-4">

                {cart.map((item, idx) => (
                  <div
                    key={idx}
                    className="d-flex align-items-center justify-content-between py-3 border-bottom"
                  >
                    {/* Product Info */}
                    <div className="d-flex align-items-center gap-4">

                      <img
                        src={item.imageUrl || "https://via.placeholder.com/100"}
                        alt={item.name}
                        style={{
                          width: "95px",
                          height: "95px",
                          objectFit: "cover",
                          borderRadius: "16px"
                        }}
                        className="shadow-sm"
                      />

                      <div>
                        <h5 className="mb-1 fw-semibold">{item.name}</h5>

                        <span className="fw-bold text-success fs-5">
                          ₹{item.price}
                        </span>

                        {/* Quantity Controls */}
                        <div className="d-flex align-items-center gap-2 mt-2">
                          <button
                            className="btn btn-sm btn-outline-dark"
                            onClick={() => decreaseQty(idx)}
                          >
                            −
                          </button>

                          <span className="fw-semibold">{item.quantity}</span>

                          <button
                            className="btn btn-sm btn-outline-dark"
                            onClick={() => increaseQty(idx)}
                          >
                            +
                          </button>
                        </div>
                      </div>
                    </div>

                    {/* Remove Button */}
                    <button
                      className="btn btn-sm btn-outline-danger rounded-pill px-3"
                      onClick={() => removeFromCart(idx)}
                    >
                      Remove
                    </button>
                  </div>
                ))}

              </div>
            </div>
          </div>

          {/* RIGHT SIDE – ORDER SUMMARY */}
          <div className="col-lg-4">
            <div className="card border-0 shadow-lg rounded-4">
              <div className="card-body p-4">

                <h5 className="fw-bold mb-4">Order Summary</h5>

                <div className="d-flex justify-content-between mb-3">
                  <span>Subtotal</span>
                  <span>₹{total.toFixed(2)}</span>
                </div>

                <div className="d-flex justify-content-between mb-3">
                  <span>Delivery Fee</span>
                  <span>₹5.00</span>
                </div>

                <div className="d-flex justify-content-between mb-3">
                  <span>Tax</span>
                  <span>₹2.00</span>
                </div>

                <hr />

                <div className="d-flex justify-content-between fw-bold fs-5 mb-4">
                  <span>Total</span>
                  <span>₹{(total + 7).toFixed(2)}</span>
                </div>

                <button
                  className="btn w-100 rounded-pill py-2 fw-semibold bg-dark text-white"
                  onClick={handleCheckout}
                >
                  Secure Checkout
                </button>

              </div>
            </div>
          </div>

        </div>
      )}
    </div>
  );
};

export default Cart;
