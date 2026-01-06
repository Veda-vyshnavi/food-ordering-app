import { useContext } from "react";
import { CartContext } from "../context/CartContext";
import { useNavigate } from "react-router-dom";
import "./Cart.css";

export default function Cart() {
  const { cart, addToCart, removeFromCart } = useContext(CartContext);
  const navigate = useNavigate();

  const totalPrice = cart.reduce(
    (sum, item) => sum + item.price * item.qty,
    0
  );

  if (cart.length === 0) {
    return <h2 style={{ textAlign: "center" }}>Your cart is empty 🛒</h2>;
  }

  return (
    <div className="cart-page">
      <h1>Your Cart</h1>

      {cart.map((item) => (
        <div key={item.id} className="cart-item">
          <img src={item.imgUrl} alt={item.name} />

          <div>
            <h3>{item.name}</h3>
            <p>Price: ₹{item.price}</p>

            <div style={{ display: "flex", gap: "10px", alignItems: "center" }}>
              <button onClick={() => removeFromCart(item.id)}>-</button>
              <span>{item.qty}</span>
              <button onClick={() => addToCart(item)}>+</button>
            </div>

            <p>Total: ₹{item.price * item.qty}</p>
          </div>
        </div>
      ))}

      <h2>Total Amount: ₹{totalPrice.toFixed(2)}</h2>

      {/* Redirect instead of clearing cart */}
      <button
        className="checkout-btn"
        onClick={() => navigate("/payment")}
      >
        Proceed to Payment 💳
      </button>
    </div>
  );
}
