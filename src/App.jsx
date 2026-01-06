import { BrowserRouter, Routes, Route } from "react-router-dom";
import { useContext } from "react";

import Navbar from "./components/Navbar";
import Toast from "./components/Toast";

import Home from "./pages/Home";
import Menu from "./pages/Menu";
import Login from "./pages/Login";
import { Register } from "./pages/Register";
import Cart from "./pages/Cart";
import Payment from "./pages/Payment";

import { CartProvider, CartContext } from "./context/CartContext";

/* Separate component so we can use useContext */
function AppContent() {
  const { toast } = useContext(CartContext);

  return (
    <>
      <Navbar />
      <Toast message={toast} />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/menu" element={<Menu />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/payment" element={<Payment/>}/>
      </Routes>
    </>
  );
}

export default function App() {
  return (
    <CartProvider>
      <BrowserRouter>
        <AppContent />
      </BrowserRouter>
    </CartProvider>
  );
}
