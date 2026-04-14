import React, { useEffect, useState } from "react";
import { Carousel, Button } from "react-bootstrap";
import { API } from "../api";

const FeaturedFood = ({ addToCart }) => {
  const [featured, setFeatured] = useState([]);

  useEffect(() => {
    API.get("/foods?featured=true")
      .then(res => setFeatured(res.data))
      .catch(err => console.error(err));
  }, []);

  return (
    <div className="container my-5">
      <h2 className="text-center mb-4">🔥 Featured Dishes</h2>
      <Carousel>
        {featured.map(food => (
          <Carousel.Item key={food.id}>
            <div className="d-flex justify-content-center">
              <img
                className="d-block rounded"
                src={food.imageUrl || "https://via.placeholder.com/500"}
                alt={food.name}
                style={{ height: "300px", objectFit: "cover" }}
              />
            </div>
            <Carousel.Caption>
              <h5>{food.name}</h5>
              <p>${food.price}</p>
              <Button variant="success" onClick={() => addToCart(food)}>Add to Cart</Button>
            </Carousel.Caption>
          </Carousel.Item>
        ))}
      </Carousel>
    </div>
  );
};

export default FeaturedFood;
