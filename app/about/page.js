
"use client";

import Link from "next/link";
import { useState } from "react";

export default function About() {
  const [language, setLanguage] = useState("TR");
  const en = language === "EN";

  return (
    <main>
      <header className="site-header">
        <div className="container nav-container">
          <Link href="/" className="logo">
            <span className="logo-icon">✚</span>
            Smart<span>Clinic</span>
          </Link>

          <nav className="nav-links open">
            <Link href="/">{en ? "Home" : "Ana Sayfa"}</Link>
            <Link href="/about">{en ? "About" : "Hakkımızda"}</Link>
            <Link href="/doctors">{en ? "Doctors" : "Doktorlarımız"}</Link>
            <Link href="/contact">{en ? "Contact" : "İletişim"}</Link>
          </nav>

          <div className="nav-actions">
            <button
              className="language-button"
              onClick={() => setLanguage(en ? "TR" : "EN")}
            >
              {language} ⇄
            </button>
            <Link href="/#appointment" className="btn btn-primary nav-appointment">
              {en ? "Book Appointment" : "Randevu Oluştur"}
            </Link>
          </div>
        </div>
      </header>

      <section className="section">
        <div className="container about-grid">
          <div className="about-image">
            <img
              src="https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=900"
              alt={en ? "Healthcare professionals" : "Sağlık çalışanları"}
            />
            <div className="about-badge">
              <strong>10+</strong>
              <span>{en ? "Years of Experience" : "Yıllık Deneyim"}</span>
            </div>
          </div>

          <div className="about-content">
            <span className="eyebrow">
              {en ? "ABOUT SMART CLINIC" : "SMART CLINIC HAKKINDA"}
            </span>

            <h1>
              {en
                ? "Healthcare Built Around You"
                : "Sağlığınız İçin Tasarlanmış Sağlık Hizmeti"}
            </h1>

            <p>
              {en
                ? "Smart Clinic brings together modern healthcare technology and a patient-focused approach. Our goal is to make quality healthcare accessible, comfortable and reliable."
                : "Smart Clinic, modern sağlık teknolojisini hasta odaklı bir yaklaşımla bir araya getirir. Amacımız kaliteli sağlık hizmetini erişilebilir, konforlu ve güvenilir hale getirmektir."}
            </p>

            <p>
              {en
                ? "Our experienced team aims to provide clear information and attentive care at every stage of your healthcare journey."
                : "Deneyimli ekibimiz, sağlık yolculuğunuzun her aşamasında anlaşılır bilgilendirme ve özenli hizmet sunmayı hedefler."}
            </p>

            <ul>
              <li>✓ {en ? "Experienced healthcare team" : "Deneyimli sağlık ekibi"}</li>
              <li>✓ {en ? "Modern medical technology" : "Modern tıbbi teknoloji"}</li>
              <li>✓ {en ? "Patient-focused service" : "Hasta odaklı hizmet"}</li>
            </ul>

            <Link href="/doctors" className="btn btn-primary">
              {en ? "Meet Our Doctors" : "Doktorlarımızı Tanıyın"} →
            </Link>
          </div>
        </div>
      </section>

      <section className="section" style={{ background: "var(--surface)" }}>
        <div className="container">
          <div className="section-heading">
            <span>{en ? "OUR VALUES" : "DEĞERLERİMİZ"}</span>
            <h2>{en ? "What Makes Us Different?" : "Bizi Farklı Kılan Nedir?"}</h2>
          </div>

          <div className="grid-3">
            {[
              {
                icon: "♡",
                title: en ? "Patient First" : "Önce Hasta",
                desc: en
                  ? "We put patient needs and comfort at the center of our approach."
                  : "Hasta ihtiyaçlarını ve konforunu yaklaşımımızın merkezine koyuyoruz.",
              },
              {
                icon: "✚",
                title: en ? "Modern Healthcare" : "Modern Sağlık",
                desc: en
                  ? "We follow modern healthcare practices and technology."
                  : "Modern sağlık uygulamalarını ve teknolojilerini takip ediyoruz.",
              },
              {
                icon: "✓",
                title: en ? "Trust and Care" : "Güven ve Özen",
                desc: en
                  ? "We value transparent communication and attentive service."
                  : "Şeffaf iletişime ve özenli hizmete önem veriyoruz.",
              },
            ].map((item) => (
              <article className="card" key={item.title} style={{ padding: 28 }}>
                <div className="service-icon">{item.icon}</div>
                <h3>{item.title}</h3>
                <p>{item.desc}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <footer className="site-footer">
        <div className="footer-bottom">
          © 2026 Smart Clinic. {en ? "All rights reserved." : "Tüm hakları saklıdır."}
        </div>
      </footer>
    </main>
  );
}
