import React, { useState } from "react";
import FoodList from "../components/FoodList";

const Home = ({ addToCart }) => {
  return <FoodList addToCart={addToCart} />;
};

export default Home;
