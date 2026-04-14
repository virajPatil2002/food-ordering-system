import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { QRCodeCanvas } from "qrcode.react";
import { API } from "../api";

const Payment = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const cart = location.state?.cart || [];

  const [customerName, setCustomerName] = useState("");
  const [address, setAddress] = useState("");
  const [paymentMethod, setPaymentMethod] = useState("UPI");
  const [qrValue, setQrValue] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  if (cart.length === 0) {
    return (
      <div className="container mt-5 text-center">
        <h3 className="text-danger">Your cart is empty!</h3>
      </div>
    );
  }

  const subtotal = cart.reduce((acc, item) => acc + item.price * item.quantity, 0);
  const deliveryFee = 5;
  const tax = 2;
  const total = subtotal + deliveryFee + tax;

  const handleQRClick = () => {
    setPaymentMethod("QR");
    const randomRef = "TXN" + Date.now();
    const upiString = `upi://pay?pa=example@upi&pn=YourShop&am=${total.toFixed(2)}&tr=${randomRef}`;
    setQrValue(upiString);
  };

  const handlePayment = async () => {
    if (!customerName || !address) {
      setError("Please fill all the details.");
      return;
    }
    setLoading(true);
    setError("");

    try {
      for (const item of cart) {
        const orderData = {
          customerName,
          address,
          paymentMode: paymentMethod,
          status: paymentMethod === "COD" ? "Pending" : "Paid",
          imageUrl: item.imageUrl || "",
        };
        await API.post("/orders", orderData);
      }
      alert("Order placed successfully!");
      navigate("/");
    } catch (err) {
      console.error("Order failed:", err);
      setError("Failed to place order. Try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleCancel = () => {
    if (!window.confirm("Are you sure you want to cancel?")) return;
    setCustomerName("");
    setAddress("");
    setPaymentMethod("UPI");
    setQrValue("");
    setError("");
    navigate("/cart");
  };

  return (
    <div className="container py-5" style={{ minHeight: "100vh", background: "#f6f8fb" }}>
      <div className="row justify-content-center">
        <div className="col-lg-11">
          <div className="row g-4">

            {/* CART */}
            <div className="col-lg-5">
              <div className="card border-0 shadow rounded-4 p-4">
                <h4 className="fw-bold mb-4">🛒 Order Summary</h4>

                {cart.map((item, idx) => (
                  <div key={idx} className="d-flex align-items-center mb-3 p-3 border rounded-3 bg-light">
                    <img
                      src={item.imageUrl || "https://via.placeholder.com/80"}
                      alt={item.name}
                      className="rounded"
                      style={{ width: "70px", height: "70px", objectFit: "cover" }}
                    />
                    <div className="ms-3 flex-grow-1">
                      <h6 className="mb-1">{item.name}</h6>
                      <small className="text-muted">Qty: {item.quantity}</small>
                    </div>
                    <strong>₹{item.price * item.quantity}</strong>
                  </div>
                ))}

                <div className="p-3 mt-3 bg-white rounded-3 border">
                  <div className="d-flex justify-content-between">
                    <span>Subtotal</span>
                    <span>₹{subtotal.toFixed(2)}</span>
                  </div>
                  <div className="d-flex justify-content-between">
                    <span>Delivery</span>
                    <span>₹{deliveryFee}</span>
                  </div>
                  <div className="d-flex justify-content-between">
                    <span>Tax</span>
                    <span>₹{tax}</span>
                  </div>
                  <hr />
                  <div className="d-flex justify-content-between fw-bold fs-5">
                    <span>Total</span>
                    <span>₹{total.toFixed(2)}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* PAYMENT */}
            <div className="col-lg-7">
              <div className="card border-0 shadow-lg rounded-4 p-4">

                <h4 className="fw-bold mb-4">💳 Payment Details</h4>

                {/* INPUTS */}
                <div className="mb-3">
                  <label className="fw-semibold">Full Name</label>
                  <input
                    type="text"
                    className="form-control form-control-lg rounded-3"
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                  />
                </div>

                <div className="mb-3">
                  <label className="fw-semibold">Delivery Address</label>
                  <textarea
                    className="form-control form-control-lg rounded-3"
                    rows="3"
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                  />
                </div>

                {/* PAYMENT OPTIONS */}
                <div className="mb-4">
                  <label className="fw-semibold mb-3">Choose Payment</label>

                  <div className="d-flex flex-column gap-3">

                    <div className={`pay-box ${paymentMethod === "UPI" ? "active" : ""}`}
                      onClick={() => { setPaymentMethod("UPI"); setQrValue(""); }}>
                      <img src="data:image/jpeg;base64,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" />
                      <div>
                        <h6>UPI</h6>
                        <small>GPay / PhonePe / Paytm</small>
                      </div>
                    </div>

                    <div className={`pay-box ${paymentMethod === "QR" ? "active" : ""}`}
                      onClick={handleQRClick}>
                      <img src="https://cdn-icons-png.flaticon.com/512/483/483408.png" />
                      <div>
                        <h6>Scan QR</h6>
                        <small>Instant Payment</small>
                      </div>
                    </div>

                    <div className={`pay-box ${paymentMethod === "COD" ? "active" : ""}`}
                      onClick={() => { setPaymentMethod("COD"); setQrValue(""); }}>
                      <img src="https://cdn-icons-png.flaticon.com/512/2331/2331941.png" />
                      <div>
                        <h6>Cash on Delivery</h6>
                        <small>Pay later</small>
                      </div>
                    </div>

                  </div>

                  {/* BRANDS */}
                  <div className="text-center mt-4">
                    <p className="fw-semibold mb-2">We Accept</p>
                    <div className="d-flex justify-content-center gap-3 flex-wrap">
                      <img src="data:image/jpeg;base64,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" height="28" />
                      <img src="https://upload.wikimedia.org/wikipedia/commons/2/2a/Mastercard-logo.svg" height="28" />
                      <img src="https://upload.wikimedia.org/wikipedia/commons/f/f2/Google_Pay_Logo.svg" height="28" />
                      <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRBwnpXnsQT9TBtcMqYWu0egjfhjDdaaoV52A&s" height="28" />
                    </div>
                  </div>

                  {/* QR */}
                  {paymentMethod === "QR" && qrValue && (
                    <div className="qr-box mt-4">
                      <p className="fw-bold">Scan to pay ₹{total.toFixed(2)}</p>
                      <QRCodeCanvas value={qrValue} size={180} />
                    </div>
                  )}
                </div>

                {error && <div className="text-danger mb-3">{error}</div>}

                {/* BUTTONS */}
                <div className="d-flex gap-3">
                  <button className="btn btn-outline-danger w-50" onClick={handleCancel}>
                    Cancel
                  </button>
                  <button className="btn btn-success w-50" onClick={handlePayment}>
                    {loading ? "Processing..." : "Pay Now"}
                  </button>
                </div>

              </div>
            </div>

          </div>
        </div>
      </div>

      {/* STYLE */}
      <style>{`
        .pay-box {
          display:flex;
          align-items:center;
          gap:15px;
          padding:15px;
          border-radius:12px;
          border:1px solid #ddd;
          cursor:pointer;
          transition:0.3s;
          background:#fff;
        }

        .pay-box img {
          width:40px;
        }

        .pay-box:hover {
          transform:translateY(-3px);
          box-shadow:0 8px 20px rgba(0,0,0,0.1);
        }

        .pay-box.active {
          border:2px solid #0d6efd;
          background:#eef6ff;
        }

        .qr-box {
          text-align:center;
          padding:20px;
          border-radius:12px;
          background:#fff;
          border:1px dashed #ccc;
        }
      `}</style>
    </div>
  );
};

export default Payment;