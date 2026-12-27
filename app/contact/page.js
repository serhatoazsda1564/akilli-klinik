
"use client";

import Link from "next/link";
import { useState } from "react";

export default function ContactPage() {
  const [language, setLanguage] = useState("TR");
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });
  const [success, setSuccess] = useState(false);

  const en = language === "EN";

  function handleSubmit(e) {
    e.preventDefault();

    if (!form.name || !form.email || !form.phone || !form.subject || !form.message) {
      alert(en ? "Please fill in all fields." : "Lütfen tüm alanları doldurun.");
      return;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(form.email)) {
      alert(en ? "Please enter a valid email address." : "Geçerli bir e-posta adresi girin.");
      return;
    }

    setSuccess(true);
    setForm({
      name: "",
      email: "",
      phone: "",
      subject: "",
      message: "",
    });
  }

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
    setSuccess(false);
  }

  return (
    <>
      <header className="site-header">
        <div className="container nav-container">
          <Link href="/" className="logo">✚ Akıllı Klinik</Link>

          <nav className="nav-links">
            <Link href="/">{en ? "Home" : "Ana Sayfa"}</Link>
            <Link href="/about">{en ? "About Us" : "Hakkımızda"}</Link>
            <Link href="/doctors">{en ? "Our Doctors" : "Doktorlarımız"}</Link>
            <Link href="/contact">{en ? "Contact" : "İletişim"}</Link>
          </nav>

          <div className="nav-actions">
            <button
              className="language-button"
              onClick={() => setLanguage(en ? "TR" : "EN")}
            >
              {en ? "TR" : "EN"}
            </button>
            <Link href="/contact" className="btn btn-primary">
              {en ? "Appointment" : "Randevu Al"}
            </Link>
          </div>
        </div>
      </header>

      <main>
        <section className="section">
          <div className="container">
            <div className="section-heading">
              <span>{en ? "CONTACT US" : "BİZE ULAŞIN"}</span>
              <h1>{en ? "We Are Here for You" : "Size Yardımcı Olmak İçin Buradayız"}</h1>
              <p>
                {en
                  ? "Contact us for your questions, suggestions and appointment requests."
                  : "Sorularınız, önerileriniz ve randevu talepleriniz için bizimle iletişime geçin."}
              </p>
            </div>

            <div className="contact-grid">
              <div className="contact-info">
                <div className="card" style={{ padding: "28px", marginBottom: "18px" }}>
                  <div style={{ fontSize: "28px", marginBottom: "12px" }}>📍</div>
                  <h3>{en ? "Our Address" : "Adresimiz"}</h3>
                  <p>{en ? "Antalya, Türkiye" : "Antalya, Türkiye"}</p>
                </div>

                <div className="card" style={{ padding: "28px", marginBottom: "18px" }}>
                  <div style={{ fontSize: "28px", marginBottom: "12px" }}>📞</div>
                  <h3>{en ? "Phone" : "Telefon"}</h3>
                  <p>+90 242 000 00 00</p>
                </div>

                <div className="card" style={{ padding: "28px" }}>
                  <div style={{ fontSize: "28px", marginBottom: "12px" }}>✉️</div>
                  <h3>{en ? "Email" : "E-posta"}</h3>
                  <p>info@akilliklinik.com</p>
                </div>
              </div>

              <form className="card contact-form" onSubmit={handleSubmit}>
                <h2>{en ? "Send Us a Message" : "Bize Mesaj Gönderin"}</h2>

                <label htmlFor="name">{en ? "Full Name" : "Ad Soyad"}</label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  placeholder={en ? "Your full name" : "Adınızı ve soyadınızı girin"}
                  value={form.name}
                  onChange={handleChange}
                  required
                />

                <label htmlFor="email">{en ? "Email Address" : "E-posta Adresi"}</label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  placeholder="example@email.com"
                  value={form.email}
                  onChange={handleChange}
                  required
                />

                <label htmlFor="phone">{en ? "Phone Number" : "Telefon Numarası"}</label>
                <input
                  id="phone"
                  name="phone"
                  type="tel"
                  placeholder="+90 5XX XXX XX XX"
                  value={form.phone}
                  onChange={handleChange}
                  required
                />

                <label htmlFor="subject">{en ? "Subject" : "Konu"}</label>
                <select
                  id="subject"
                  name="subject"
                  value={form.subject}
                  onChange={handleChange}
                  required
                >
                  <option value="">{en ? "Select a subject" : "Konu seçin"}</option>
                  <option value="appointment">{en ? "Appointment" : "Randevu"}</option>
                  <option value="information">{en ? "Information" : "Bilgi Talebi"}</option>
                  <option value="other">{en ? "Other" : "Diğer"}</option>
                </select>

                <label htmlFor="message">{en ? "Your Message" : "Mesajınız"}</label>
                <textarea
                  id="message"
                  name="message"
                  rows="5"
                  placeholder={en ? "Write your message here..." : "Mesajınızı buraya yazın..."}
                  value={form.message}
                  onChange={handleChange}
                  required
                />

                <button type="submit" className="btn btn-primary">
                  {en ? "Send Message" : "Mesajı Gönder"}
                </button>

                {success && (
                  <p role="status" style={{ color: "var(--success)", marginTop: "15px", fontWeight: "700" }}>
                    {en
                      ? "Your message has been received successfully!"
                      : "Mesajınız başarıyla alındı!"}
                  </p>
                )}
              </form>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="container">
          <div className="footer-bottom">
            <p>© 2026 {en ? "Smart Clinic. All rights reserved." : "Akıllı Klinik. Tüm hakları saklıdır."}</p>
          </div>
        </div>
      </footer>
    </>
  );
}
