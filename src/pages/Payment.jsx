import { useContext, useState } from "react";
import { CartContext } from "../context/CartContext";
import "./payment.css";

export default function Payment() {
  const { cart } = useContext(CartContext);
  const [paymentMethod, setPaymentMethod] = useState("");

  const totalAmount = cart.reduce(
    (sum, item) => sum + item.price * item.qty,
    0
  );

  if (cart.length === 0) {
    return <h2 style={{ textAlign: "center" }}>No items to pay for 💳</h2>;
  }

  const handlePayment = () => {
    alert(`Payment successful using ${paymentMethod} ✅`);
  };

  return (
    <div className="payment-container">
      <h1 className="payment-title">Payment Page 💳</h1>

      <h2>Order Summary</h2>
      {cart.map((item) => (
        <div className="order-item" key={item.id}>
          <div>
            <strong>{item.name}</strong>
            <p>Restaurant: {item.restaurant}</p>
            <p>Quantity: {item.qty}</p>
          </div>
          <div>₹{(item.price * item.qty).toFixed(2)}</div>
        </div>
      ))}

      <h2>Total Amount: ₹{totalAmount.toFixed(2)}</h2>

      <h3>Select Payment Method</h3>
      <div className="payment-options">
        <label>
          <input
            type="radio"
            name="payment"
            value="UPI"
            onChange={(e) => setPaymentMethod(e.target.value)}
          />
          UPI
        </label>

        <label>
          <input
            type="radio"
            name="payment"
            value="Card"
            onChange={(e) => setPaymentMethod(e.target.value)}
          />
          Debit / Credit Card
        </label>

        <label>
          <input
            type="radio"
            name="payment"
            value="Cash"
            onChange={(e) => setPaymentMethod(e.target.value)}
          />
          Cash on Delivery
        </label>
      </div>

      {paymentMethod === "UPI" && (
        <div className="payment-box">
          <h3>Scan UPI QR Code</h3>
          <img
            src="https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=upi://pay?pa=foodapp@upi"
            alt="UPI QR"
          />
          <p>Scan using Google Pay / PhonePe / Paytm</p>
        </div>
      )}

      {paymentMethod === "Card" && (
        <div className="payment-box">
          <h3>Enter Card Details</h3>
          <input type="text" placeholder="Card Number" />
          <input type="text" placeholder="Card Holder Name" />
          <div className="card-row">
            <input type="text" placeholder="MM/YY" />
            <input type="password" placeholder="CVV" />
          </div>
        </div>
      )}

      {paymentMethod === "Cash" && (
        <div className="payment-box">
          <h3>Cash on Delivery</h3>
          <p>You can pay ₹{totalAmount.toFixed(2)} when your order arrives 🚚</p>
        </div>
      )}

      <button
        className="pay-btn"
        disabled={!paymentMethod}
        onClick={handlePayment}
      >
        Pay Now
      </button>
    </div>
  );
}
