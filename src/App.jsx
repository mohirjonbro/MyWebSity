import React, { useState, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/navbar/Navbar";
import Home from "./pages/home/Home";
import BuyurtmaBerish from "./pages/buyurtmaBerish/BuyurtmaBerish";
import ProductList from "./mook/ProductList";
import About from "./pages/About/About";
import Services from "./pages/services/Services";
import Contact from "./pages/concat/Caontact";
import "./App.css";

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(true);
  const [menuOpen, setMenuOpen] = useState(false); // menyu holati

  // ✅ Savat holati
  const [cartItems, setCartItems] = useState(() => {
    const savedCart = localStorage.getItem("cart");
    return savedCart ? JSON.parse(savedCart) : [];
  });

  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cartItems));
  }, [cartItems]);

  // ✅ Mahsulot qo‘shish
  const addToCart = (product) => {
    const existing = cartItems.find((item) => item.id === product.id);
    if (existing) {
      setCartItems(
        cartItems.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        )
      );
    } else {
      setCartItems([...cartItems, { ...product, quantity: 1 }]);
    }
  };

  // ✅ Mahsulot o‘chirish
  const removeFromCart = (id) => {
    setCartItems(cartItems.filter((item) => item.id !== id));
  };

  // ✅ Mahsulot miqdorini yangilash
  const updateQuantity = (id, newQty) => {
    if (newQty <= 0) {
      removeFromCart(id);
    } else {
      setCartItems(
        cartItems.map((item) =>
          item.id === id ? { ...item, quantity: newQty } : item
        )
      );
    }
  };

  // ✅ Logout qilish
  const handleLogout = () => {
    setIsLoggedIn(false);
    localStorage.removeItem("cart");
    console.log("Tizimdan chiqildi.");
  };

  const totalItems = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="app">
      <Router>
        {isLoggedIn ? (
          <>
            <Navbar
              cartCount={totalItems}
              cartItems={cartItems}
              onRemove={removeFromCart}
              onUpdate={updateQuantity}
              setMenuOpen={setMenuOpen} // menyu holati prop orqali uzatilyapti
            />

            <div className={`main-content ${menuOpen ? "menu-open" : ""}`}>
              <Routes>
                <Route
                  path="/"
                  element={
                    <>
                      <Home />
                      <ProductList addToCart={addToCart} />
                    </>
                  }
                />
                <Route
                  path="/buyurtma"
                  element={
                    <BuyurtmaBerish
                      cartItems={cartItems}
                      setCartItems={setCartItems}
                      onLogout={handleLogout}
                    />
                  }
                />
                <Route path="/about" element={<About />} />
                <Route path="/services" element={<Services />} />
                <Route path="/contact" element={<Contact />} />
              </Routes>
            </div>
          </>
        ) : (
          <div style={{ textAlign: "center", marginTop: "50px" }}>
            <h2>Iltimos, tizimga kiring</h2>
          </div>
        )}
      </Router>
    </div>
  );
}

export default App;
