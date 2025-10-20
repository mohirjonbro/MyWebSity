import React from "react";
import "./Services.css";
// import services from "../../data/servicesData";

const Services = () => {
  return (
    <div className="services-page">
      <div className="services-intro">
        <h1>Bizning Xizmatlar</h1>
        <p>
          Biz Shop City platformasida zamonaviy, xavfsiz va qulay internet do‘konlar
          yaratish bo‘yicha to‘liq xizmatlar ko‘rsatamiz. Mahsulotlaringizni onlayn
          sotish uchun kerak bo‘lgan barcha texnik, dizayn va marketing ishlarini
          biz bajarib beramiz.
        </p>
        <p>
          Siz faqat biznesingizga e’tibor qarating — qolganini biz hal qilamiz!
          Quyida sizga taklif qilayotgan asosiy xizmatlarimiz ro‘yxati bilan tanishing.
        </p>
      </div>

      <div className="services-list">

      </div>

      <div className="services-summary">
        <h2>Nega biz bilan ishlash foydali?</h2>
        <ul>
          <li>✅ 100% mobil moslashuvchan internet do‘konlar</li>
          <li>✅ Click/Payme bilan xavfsiz to‘lov tizimlari</li>
          <li>✅ Foydalanuvchiga qulay boshqaruv paneli</li>
          <li>✅ Mahsulotlar yuklashda yordam</li>
          <li>✅ SEO va marketing orqali trafik oshirish</li>
          <li>✅ Tez va texnik qo‘llab-quvvatlash</li>
        </ul>
      </div>
    </div>
  );
};

export default Services;
