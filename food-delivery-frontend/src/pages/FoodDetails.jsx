import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";

const FoodDetails = ({ addToCart }) => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [food, setFood] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios
      .get(`http://localhost:8080/api/foods/${id}`)
      .then((res) => {
        setFood(res.data);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setLoading(false);
      });
  }, [id]);

  if (loading) {
    return <div className="container mt-5 text-center">Loading...</div>;
  }

  if (!food) {
    return <div className="container mt-5 text-center text-danger">Food item not found!</div>;
  }

  const handleAddToCart = () => {
    if (addToCart) addToCart(food);
    navigate("/cart");
  };

  const handleOrderNow = () => {
    navigate("/payment", { state: { food } }); // ✅ Redirect with food data
  };

  return (
    <div className="container mt-5">
      <div className="row g-4 align-items-center">

        {/* Food Image */}
        <div className="col-md-6">
          <div className="card shadow-lg rounded-4 overflow-hidden">
            <img
              src={food.imageUrl || "https://via.placeholder.com/500"}
              alt={food.name}
              className="img-fluid"
              style={{ maxHeight: "400px", objectFit: "cover", transition: "transform 0.3s" }}
            />
          </div>
        </div>

        {/* Food Info */}
        <div className="col-md-6">
          <h1 className="fw-bold display-5">{food.name}</h1>
          <p className="text-muted mt-3 fs-5">{food.description || "Delicious and freshly prepared."}</p>

          <div className="d-flex align-items-center gap-3 mt-3 mb-4">
            <span className="badge bg-primary px-3 py-2 fs-6">{food.category || "General"}</span>
            <h3 className="text-success fw-bold mb-0">₹{food.price}</h3>
          </div>

          {/* Buttons */}
          <div className="d-flex gap-3 mt-4 flex-wrap">
            <button
              className="btn btn-dark btn-lg rounded-pill px-4 shadow-sm hover-scale"
              onClick={handleAddToCart}
            >
              Add to Cart
            </button>
            <button
              className="btn btn-success btn-lg rounded-pill px-4 shadow-sm hover-scale"
              onClick={handleOrderNow}
            >
              Order Now
            </button>
          </div>

          {/* Ingredients */}
          <div className="mt-5">
            <h5 className="fw-bold">Ingredients:</h5>
            <p className="text-muted fs-6">{food.ingredients || "Fresh and high-quality ingredients used."}</p>
          </div>
        </div>
      </div>

      {/* Button hover effects */}
      <style>{`
        .hover-scale:hover {
          transform: scale(1.05);
          transition: transform 0.3s ease;
        }
        .shadow-sm {
          transition: box-shadow 0.3s ease;
        }
        .shadow-sm:hover {
          box-shadow: 0 10px 25px rgba(0,0,0,0.15) !important;
        }
      `}</style>
    </div>
  );
};

export default FoodDetails;

