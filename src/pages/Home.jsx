import { Link } from "react-router-dom";
import "./Home.css";

export default function Home() {
  return (
    <div className="home-landing">

      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-content-wrapper">
          <div className="hero-text">
            <h1 className="main-title">Fresh, Fast & Delicious 🍔</h1>
            <p className="subtitle">Your favorite meals delivered hot & right on time!</p>

            <Link to="/menu">
              <button className="cta-btn primary-btn">Explore Menu</button>
            </Link>
          </div>

          <div className="hero-img-container">
            <img
              src="https://images.unsplash.com/photo-1600891964599-f61ba0e24092?auto=format&fit=crop&w=800&q=80"
              alt="Gourmet Food Dish"
              className="hero-food-image"
            />
          </div>
        </div>

        {/* Removed the CSS blobs and will use a stronger background element in CSS */}
      </section>

      {/* About Section */}
      <section className="about-section dark-bg">
        <h2 className="section-title">Why Choose Us?</h2>
        <p className="section-description">
          We bring freshly cooked, high-quality meals directly to your doorstep.
          Every dish is crafted with love, passion, and premium ingredients, guaranteeing a delightful culinary experience every time.
        </p>
      </section>

      {/* Popular Items */}
      <section className="menu-preview">
        <h2 className="section-title">Our Popular Dishes ✨</h2>

        <div className="menu-items">
          {/* Card 1 */}
          <div className="item-card popular-card">
            <div className="image-wrapper">
              <img src="https://images.unsplash.com/photo-1551218808-94e220e084d2?auto=format&fit=crop&w=600&h=400&q=80" alt="Cheeseburger" />
            </div>
            <div className="item-details">
              <h3>Cheese Burger</h3>
              <p>Juicy, cheesy, and utterly delicious.</p>
              <button className="cta-btn secondary-btn">Order Now</button>
            </div>
          </div>
          {/* Card 2 */}
          <div className="item-card popular-card">
            <div className="image-wrapper">
              <img src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=600&h=400&q=80" alt="Italian Pasta" />
            </div>
            <div className="item-details">
              <h3>Italian Pasta</h3>
              <p>Rich, creamy, and deeply flavorful.</p>
              <button className="cta-btn secondary-btn">Order Now</button>
            </div>
          </div>
          {/* Card 3 */}
          <div className="item-card popular-card">
            <div className="image-wrapper">
              <img src="https://images.unsplash.com/photo-1498579150354-977475b7ea0b?auto=format&fit=crop&w=600&h=400&q=80" alt="Fresh Salad" />
            </div>
            <div className="item-details">
              <h3>Fresh Salad</h3>
              <p>Healthy, crunchy, and refreshing greens.</p>
              <button className="cta-btn secondary-btn">Order Now</button>
            </div>
          </div>
        </div>
      </section>

      {/* Reviews */}
      <section className="review-section">
        <h2 className="section-title">What Our Customers Say ❤️</h2>

        <div className="reviews">
          <div className="review-card">
            <p className="review-text">“The best food delivery experience ever! The quality is unmatched.”</p>
            <span className="reviewer">- Priya S.</span>
          </div>

          <div className="review-card">
            <p className="review-text">“Quick delivery and super tasty meals! Always fresh and hot.”</p>
            <span className="reviewer">- Aman R.</span>
          </div>

          <div className="review-card">
            <p className="review-text">“Affordable, delicious, and fresh. Loved it! My new go-to.”</p>
            <span className="reviewer">- Kavya J.</span>
          </div>
        </div>
      </section>
    </div>
  );
}