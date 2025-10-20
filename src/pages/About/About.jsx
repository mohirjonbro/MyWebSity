import React from "react";
import "./About.css";

const About = () => {
  return (
    <div className="about-page">
      <div className="about-intro">
        <h1>Shop City haqida</h1>
        <p>
          <strong>Shop City</strong> — bu O‘zbekistonda tadbirkorlar, kichik bizneslar va yirik kompaniyalar uchun zamonaviy, ishonchli va funksional internet do‘konlar yaratib beradigan platformadir. 
        </p>
        <p>
          Biz mijozlarimizga faqat vebsayt emas, balki to‘liq e-commerce ekotizimini taqdim etamiz: to‘lov tizimlari, admin panel, mahsulot boshqaruvi, mobilga mos dizayn va marketing yechimlari — barchasi bir joyda.
        </p>
        <p>
          Shop City orqali siz o‘z brendingizni internetda tez va professional tarzda namoyon etishingiz, mahsulotlaringizni yangi mijozlarga yetkazishingiz va biznesingizni raqamlashtirishingiz mumkin.
        </p>
      </div>

      {/* Keyingi bo‘limlar (jamoa, tarix, maqsadlar, kontakt...) shu yerda davom etadi */}
    </div>
  );
};

export default About;
