import { useContext } from "react";
import { CartContext } from "../context/CartContext";
import "./FoodCard.css";

export default function FoodCard({ item }) {
  const { addToCart } = useContext(CartContext);
  const { name, price, imgUrl, restaurant } = item;

  return (
    <div className="food-card">
      <div className="card-image-wrapper">
        <img src={imgUrl} alt={name} />
      </div>

      <div className="card-details">
        <h3>{name}</h3>
        <p>From: {restaurant}</p>
        <p>₹{price.toFixed(2)}</p>

        <button
          className="add-to-cart-btn"
          onClick={() => addToCart(item)}
        >
          Add to Cart 🛒
        </button>
      </div>
    </div>
  );
}
