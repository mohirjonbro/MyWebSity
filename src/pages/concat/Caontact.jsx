import React, { useState } from "react";
import "./Caontact.css";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const BOT_TOKEN = "7589733688:AAHcuAURNmGsQA3VqaEycXc61guEXaH6xYo";  
  const CHAT_ID = "8069385823";

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const text = `
📩 *Yangi xabar*
👤 *Ism:* ${formData.name}
📧 *Email:* ${formData.email}
💬 *Xabar:* ${formData.message}
    `;

    const url = `https://api.telegram.org/bot${BOT_TOKEN}/sendMessage`;

    try {
      const res = await fetch(url, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          chat_id: CHAT_ID,
          text: text,
          parse_mode: "Markdown",
        }),
      });

      if (res.ok) {
        alert("Xabaringiz yuborildi!");
        setFormData({ name: "", email: "", message: "" });
      } else {
        alert("Telegramga yuborishda xatolik.");
      }
    } catch (err) {
      alert("Xatolik yuz berdi.");
    }
  };

  return (
    <div className="contact-page">
      <div className="contact-intro">
        <h1>Biz bilan bog‘laning</h1>
        <p>
          Savollaringiz, takliflaringiz yoki hamkorlik takliflari bo‘lsa – biz bilan bog‘lanishdan tortinmang.
          Sizga tez va samimiy javob beramiz!
        </p>
      </div>

      <div className="contact-content">
        <form className="contact-form" onSubmit={handleSubmit}>
          <label>
            Ismingiz
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
            />
          </label>

          <label>
            Email
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
            />
          </label>

          <label>
            Xabar
            <textarea
              name="message"
              value={formData.message}
              onChange={handleChange}
              required
            ></textarea>
          </label>

          <button type="submit">Yuborish</button>
        </form>

        <div className="contact-info">
          <h3>Aloqa ma’lumotlari</h3>
          <p><strong>Email:</strong> abdusattarovmohirzon@gmail.com</p>
          <p><strong>Telefon:</strong> +998 95 286 04 84</p>
          <p><strong>Manzil:</strong> Namangan shahri, Yngikorgon Tumani, Hokimyat oldi</p>
          <p><strong>Ish vaqti:</strong> Dushanba–Juma, 9:00–18:00</p>
        </div>
      </div>
    </div>
  );
};

export default Contact;
