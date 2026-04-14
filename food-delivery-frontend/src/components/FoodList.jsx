import React, { useEffect, useState, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import { API } from "../api";
import Footer from "../components/Footer";

const FoodList = ({ addToCart }) => {
  const [foods, setFoods] = useState([]);
  const [searchKeyword, setSearchKeyword] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const navigate = useNavigate();

  // ✅ Fetch foods
  useEffect(() => {
    const fetchFoods = async () => {
      try {
        const res = await API.get("/foods");
        setFoods(res.data || []);
      } catch (err) {
        console.error(err);
        setError("Failed to load food items");
      } finally {
        setLoading(false);
      }
    };

    fetchFoods();
  }, []);

  // ✅ Filter only by name & description
  const filteredFoods = useMemo(() => {
    const search = searchKeyword.toLowerCase();

    return foods.filter((food) => {
      const name = food.name?.toLowerCase() || "";
      const desc = food.description?.toLowerCase() || "";

      return name.includes(search) || desc.includes(search);
    });
  }, [foods, searchKeyword]);

  const featuredFoods = foods.slice(0, 4);

  return (
    <>
      <div className="container mt-4">

        {/* HERO */}
        <div
          className="p-5 mb-5 rounded-4 text-white text-center shadow-lg"
          style={{
            background:
              "linear-gradient(rgba(0,0,0,0.6), rgba(0,0,0,0.6)), url('https://images.unsplash.com/photo-1504674900247-0877df9cc836') center/cover",
          }}
        >
          <h1 className="fw-bold display-5">Delicious Food Delivered Fast</h1>
          <p className="lead">Fresh • Hot • At Your Doorstep</p>

          <div className="row justify-content-center mt-3">
            <div className="col-md-6">
              <input
                type="text"
                className="form-control form-control-lg rounded-pill"
                placeholder="Search food..."
                value={searchKeyword}
                onChange={(e) => setSearchKeyword(e.target.value)}
              />
            </div>
          </div>
        </div>

        {/* LOADING */}
        {loading && (
          <div className="text-center my-5">
            <h5>Loading food...</h5>
          </div>
        )}

        {/* ERROR */}
        {error && (
          <div className="text-center text-danger">{error}</div>
        )}

        {!loading && !error && (
          <>
            {/* FEATURED */}
            <h3 className="fw-bold mb-4 text-center">🔥 Featured</h3>
            <div className="row g-4 mb-5">
              {featuredFoods.map((food) => (
                <div
                  key={food.id}
                  className="col-md-6 col-lg-3"
                  onClick={() => navigate(`/food/${food.id}`)}
                  style={{ cursor: "pointer" }}
                >
                  <div className="card shadow-lg h-100 hover-scale">
                    <img
                      src={food.imageUrl || "https://via.placeholder.com/400"}
                      className="card-img-top"
                      style={{ height: "200px", objectFit: "cover" }}
                      alt={food.name}
                    />

                    <div className="card-body text-center">
                      <h5>{food.name}</h5>
                      <p className="small text-muted">
                        {food.description?.slice(0, 60)}...
                      </p>
                      <h5 className="text-success">₹{food.price}</h5>

                      <button
                        className="btn btn-dark"
                        onClick={(e) => {
                          e.stopPropagation();
                          addToCart(food);
                        }}
                      >
                        Add to Cart
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* MENU */}
            <div className="row g-4">
              {filteredFoods.length > 0 ? (
                filteredFoods.map((food) => (
                  <div
                    key={food.id}
                    className="col-md-4 col-lg-3"
                    onClick={() => navigate(`/food/${food.id}`)}
                    style={{ cursor: "pointer" }}
                  >
                    <div className="card shadow-sm h-100 hover-scale">
                      <img
                        src={food.imageUrl || "https://via.placeholder.com/400"}
                        className="card-img-top"
                        style={{ height: "200px", objectFit: "cover" }}
                        alt={food.name}
                      />

                      <div className="card-body d-flex flex-column">
                        <h6>{food.name}</h6>
                        <p className="small text-muted">
                          {food.description?.slice(0, 70)}...
                        </p>

                        <div className="mt-auto d-flex justify-content-between">
                          <span className="fw-bold text-success">
                            ₹{food.price}
                          </span>

                          <button
                            className="btn btn-primary btn-sm"
                            onClick={(e) => {
                              e.stopPropagation();
                              addToCart(food);
                            }}
                          >
                            Add
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))
              ) : (
                <div className="text-center text-muted col-12">
                  No food found
                </div>
              )}
            </div>
          </>
        )}

        {/* Hover */}
        <style>{`
          .hover-scale:hover {
            transform: scale(1.05);
            transition: 0.3s;
          }
        `}</style>
      </div>

      <Footer />
    </>
  );
};

export default FoodList;