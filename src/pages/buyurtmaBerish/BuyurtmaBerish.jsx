import React, { useState } from "react";
import { useLocation } from "react-router-dom";
import "./BuyurtmaBerish.css";

function BuyurtmaBerish() {
  const location = useLocation();
  const cartItems = location.state?.cartItems || [];

  // Default mahsulotlar (agar savat bo‘sh bo‘lsa)
  const defaultItems = [
    { id: "d1", name: "Mahsulot A", quantity: 1 },
    { id: "d2", name: "Mahsulot B", quantity: 2 },
  ];

  const [itemsToShow, setItemsToShow] = useState(
    cartItems.length === 0 ? defaultItems : cartItems
  );

  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const message = `
🛍 *Yangi Buyurtma!*
👤 Ism: ${formData.firstName} ${formData.lastName}
📧 Email: ${formData.email}
📱 Telefon: ${formData.phone}

🧾 Buyurtma:
${itemsToShow.map((item) => `🔹 ${item.name} - ${item.quantity} ta`).join("\n")}
    `;

    const token = "7589733688:AAHcuAURNmGsQA3VqaEycXc61guEXaH6xYo"; 
    const chatId = "8069385823";

    try {
      await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          chat_id: chatId,
          text: message,
          parse_mode: "Markdown",
        }),
      });

      alert("Buyurtma yuborildi!");

      // Forma va mahsulotlar tozalanadi
      setFormData({
        firstName: "",
        lastName: "",
        email: "",
        phone: "",
      });
      setItemsToShow([]); // Mahsulotlar yo‘qoladi
    } catch (error) {
      console.error("Telegram xatolik:", error);
      alert("Buyurtma yuborishda xatolik yuz berdi.");
    }
  };

  return (
    <div className="buyurtma-container">
      <h2 className="buyurtma-title">Buyurtma berish</h2>

      {itemsToShow.length === 0 ? (
        <p className="cart-empty">Savat bo‘sh</p>
      ) : (
        <ul className="cart-list">
          {itemsToShow.map((item) => (
            <li key={item.id} className="cart-item">
              <span className="item-name">{item.name}</span>
              <span>{item.quantity} ta</span>
            </li>
          ))}
        </ul>
      )}

      <form onSubmit={handleSubmit}>
        <input
          name="firstName"
          placeholder="Ismingiz"
          value={formData.firstName}
          onChange={handleChange}
          required
          className="form-field"
        />
        <input
          name="lastName"
          placeholder="Familiyangiz"
          value={formData.lastName}
          onChange={handleChange}
          required
          className="form-field"
        />
        <input
          name="email"
          type="email"
          placeholder="Email manzilingiz"
          value={formData.email}
          onChange={handleChange}
          required
          className="form-field"
        />
        <input
          name="phone"
          type="tel"
          placeholder="+998901234567"
          value={formData.phone}
          onChange={handleChange}
          required
          className="form-field"
        />

        <button type="submit" className="submit-button">
          Rasmiylashtirish
        </button>
      </form>
    </div>
  );
}

export default BuyurtmaBerish;
