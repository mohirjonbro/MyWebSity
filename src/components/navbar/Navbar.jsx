import React, { useState, useEffect } from "react";
import { useNavigate, Link, useLocation } from "react-router-dom";
import "./Navbar.css";

const Navbar = ({ cartCount, cartItems, onRemove, onUpdate, setMenuOpen }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  const toggleMenu = () => {
    setIsOpen(!isOpen);
    setMenuOpen(!isOpen); // asosiy kontentga yuborish
  };

  const toggleCart = () => setIsCartOpen(!isCartOpen);

  useEffect(() => {
    setIsOpen(false);
    setIsCartOpen(false);
    setMenuOpen(false); // sahifa o‘zgarsa menyuni yopamiz
  }, [location, setMenuOpen]);

  const calculateTotal = () => {
    return cartItems.reduce((total, item) => total + item.price * item.quantity, 0).toFixed(2);
  };

  const handleCheckout = () => {
    setIsCartOpen(false);
    navigate("/buyurtma");
  };

  return (
    <>
      <nav className="navbar">
        <div className="logo">MySite</div>

        <div className={`links ${isOpen ? "active" : ""}`}>
          <Link to="/" onClick={toggleMenu}>Home</Link>
          <Link to="/about" onClick={toggleMenu}>About</Link>
          <Link to="/services" onClick={toggleMenu}>Services</Link>
          <Link to="/contact" onClick={toggleMenu}>Contact</Link>
        </div>

        <div className="cart-icon" onClick={toggleCart}>
          🛒 <span className="cart-count">{cartCount}</span>
        </div>

        <div className="menu-icon" onClick={toggleMenu}>
          ☰
        </div>
      </nav>

      {isCartOpen && (
        <div className="cart-modal">
          <div className="cart-modal-content">
            <div className="cart-modal-header">
              <h2>Savat</h2>
              <button onClick={toggleCart} className="close-btn">&times;</button>
            </div>

            <div className="cart-items">
              {cartItems.length === 0 ? (
                <p>Savat bo'sh</p>
              ) : (
                <>
                  {cartItems.map((item) => (
                    <div key={item.id} className="cart-item">
                      <img src={item.image} alt={item.name} className="cart-item-image" />
                      <div className="cart-item-details">
                        <h4>{item.name}</h4>
                        <p>${item.price}</p>
                        <div className="quantity-controls">
                          <button onClick={() => onUpdate(item.id, item.quantity - 1)}>-</button>
                          <span>{item.quantity}</span>
                          <button onClick={() => onUpdate(item.id, item.quantity + 1)}>+</button>
                        </div>
                      </div>
                      <button onClick={() => onRemove(item.id)} className="remove-btn">&times;</button>
                    </div>
                  ))}
                  <div className="cart-total"><strong>Jami:</strong> ${calculateTotal()}</div>
                  <button className="checkout-btn" onClick={handleCheckout}>Buyurtma berish</button>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Navbar;
