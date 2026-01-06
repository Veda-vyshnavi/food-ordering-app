import { useEffect, useState } from "react";
import axios from "axios";
import FoodCard from "../components/FoodCard";
import "./Menu.css";

/* ------------------ Dummy Menu Data ------------------ */
const DUMMY_MENU_DATA = [
  { id: 1, name: "Gourmet Cheeseburger", price: 12.99, category: "Burgers", restaurant: "Burger Heaven", imgUrl: "https://i.pinimg.com/736x/3f/4e/2e/3f4e2e8d73a51499cae29647ba21b599.jpg" },
  { id: 2, name: "Spicy Chicken Burger", price: 10.5, category: "Burgers", restaurant: "Burger Heaven", imgUrl: "https://i.pinimg.com/1200x/f0/83/12/f08312b5b45b888622e24921df51cb4d.jpg" },
  { id: 3, name: "Creamy Fettuccine Alfredo", price: 15.99, category: "Pasta & Italian", restaurant: "Pasta Palace", imgUrl: "https://i.pinimg.com/1200x/06/46/c7/0646c792fe8ad2d0d54f609413f3e5d4.jpg" },
  { id: 4, name: "Margherita Pizza", price: 18.0, category: "Pizza", restaurant: "Pizza Point", imgUrl: "https://i.pinimg.com/736x/c6/04/97/c604975fda4e3f527526508a71418878.jpg" },
  { id: 5, name: "Caesar Salad", price: 9.5, category: "Salads", restaurant: "Salad Stop", imgUrl: "https://i.pinimg.com/1200x/58/4f/43/584f430dd54f19fd2a36e1391fcf7507.jpg" },
  { id: 6, name: "Pepperoni Pizza", price: 20.0, category: "Pizza", restaurant: "Pizza Point", imgUrl: "https://i.pinimg.com/736x/9f/07/ca/9f07ca45829cd07b6fee2c9506822496.jpg" },

  { id: 7, name: "Tiramisu", price: 6.99, category: "Desserts", restaurant: "Pasta Palace", imgUrl: "https://i.pinimg.com/1200x/51/e7/5d/51e75de8c3603605c50b395d8c3b5253.jpg" },
  { id: 8, name: "Chocolate Lava Cake", price: 8.5, category: "Desserts", restaurant: "Burger Heaven", imgUrl: "https://i.pinimg.com/736x/db/87/47/db8747d4bd9b2eddf19221109f99dd07.jpg" },

  { id: 9, name: "Classic Coke", price: 2.5, category: "Drinks", restaurant: "Burger Heaven", imgUrl: "https://i.pinimg.com/736x/de/f3/ea/def3ea43fc039d9739a6d094e0da3181.jpg" },
  { id: 10, name: "Blue Lagoon Mocktail", price: 5.99, category: "Drinks", restaurant: "Burger Heaven", imgUrl: "https://i.pinimg.com/736x/06/54/86/06548617e3828a247a6d0690f9350e71.jpg" },
  { id: 11, name: "Fresh Orange Juice", price: 4.0, category: "Drinks", restaurant: "Salad Stop", imgUrl: "https://i.pinimg.com/736x/4b/10/72/4b10722fc7bcfff5be611a041e329af9.jpg" },

  /* ☕ Coffee Items */
  { id: 12, name: "Espresso", price: 3.5, category: "Drinks", restaurant: "The Daily Grind Café", imgUrl: "https://i.pinimg.com/1200x/a8/02/a3/a802a3347368a5155c3ba3388bc77ce1.jpg" },
  { id: 13, name: "Latte", price: 5.0, category: "Drinks", restaurant: "The Daily Grind Café", imgUrl: "https://i.pinimg.com/736x/50/f1/7c/50f17c380525acf16c5ad8df185b1554.jpg" },
  { id: 14, name: "Iced Caramel Macchiato", price: 6.5, category: "Drinks", restaurant: "The Daily Grind Café", imgUrl: "https://i.pinimg.com/1200x/85/84/c1/8584c17f8b1c0c7b4b80df51541ca335.jpg" }
];

/* ------------------ Menu Component ------------------ */
export default function Menu() {
  const [menu, setMenu] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeCategory, setActiveCategory] = useState("All");
  const [activeRestaurant, setActiveRestaurant] = useState("All");

  useEffect(() => {
    setLoading(true);
    setTimeout(() => {
      setMenu(DUMMY_MENU_DATA);
      setLoading(false);
    }, 500);
  }, []);

  /* Unique filters */
  const categories = ["All", ...new Set(menu.map(item => item.category))];
  const restaurants = ["All", ...new Set(menu.map(item => item.restaurant))];

  /* Filter logic */
  const filteredMenu = menu.filter(item => {
    const categoryMatch =
      activeCategory === "All" || item.category === activeCategory;
    const restaurantMatch =
      activeRestaurant === "All" || item.restaurant === activeRestaurant;
    return categoryMatch && restaurantMatch;
  });

  /* 🔥 GROUP BY RESTAURANT */
  const groupedByRestaurant = filteredMenu.reduce((acc, item) => {
    if (!acc[item.restaurant]) {
      acc[item.restaurant] = [];
    }
    acc[item.restaurant].push(item);
    return acc;
  }, {});

  return (
    <div className="menu-page">
      <header className="menu-hero">
        <h1 className="menu-title">Our Full Menu Selection 🍽️</h1>
        <p className="menu-subtitle">
          Explore dishes from our finest local restaurants
        </p>
      </header>

      <div className="menu-content-wrapper">
        {/* ---------------- Sidebar Filters ---------------- */}
        <aside className="menu-sidebar">
          <div className="filter-group">
            <h3>Filter by Category</h3>
            <div className="filter-buttons">
              {categories.map(cat => (
                <button
                  key={cat}
                  className={`filter-btn ${
                    activeCategory === cat ? "active-filter" : ""
                  }`}
                  onClick={() => setActiveCategory(cat)}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="filter-group">
            <h3>Filter by Restaurant</h3>
            <div className="filter-buttons">
              {restaurants.map(rest => (
                <button
                  key={rest}
                  className={`filter-btn ${
                    activeRestaurant === rest ? "active-filter" : ""
                  }`}
                  onClick={() => setActiveRestaurant(rest)}
                >
                  {rest}
                </button>
              ))}
            </div>
          </div>
        </aside>

        {/* ---------------- Main Content ---------------- */}
        <main className="menu-main-section">
          {loading ? (
            <div className="loading-spinner">Loading Menu...</div>
          ) : Object.keys(groupedByRestaurant).length > 0 ? (
            Object.keys(groupedByRestaurant).map(restaurant => (
              <div key={restaurant} className="restaurant-section">
                <h2 className="restaurant-title">{restaurant}</h2>

                <div className="menu-grid">
                  {groupedByRestaurant[restaurant].map(item => (
                    <FoodCard key={item.id} item={item} />
                  ))}
                </div>
              </div>
            ))
          ) : (
            <p className="no-results">
              No dishes found matching the selected filters.
            </p>
          )}
        </main>
      </div>
    </div>
  );
}
