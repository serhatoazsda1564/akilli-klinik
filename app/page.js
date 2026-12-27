"use client";

import { useState } from "react";
import Link from "next/link";

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [language, setLanguage] = useState("TR");
  const [submitted, setSubmitted] = useState(false);

  const en = language === "EN";

  // Üst menüdeki bağlantıların gerçek sayfa adresleri
  const navPaths = ["/", "/about", "/#services", "/doctors", "/contact"];

  const content = {
    nav: en
      ? ["Home", "About", "Services", "Doctors", "Contact"]
      : ["Ana Sayfa", "Hakkımızda", "Hizmetler", "Doktorlarımız", "İletişim"],

    title: en ? "Your Health Is Our Priority" : "Sağlığınız Bizim Önceliğimiz",

    description: en
      ? "Modern healthcare, experienced doctors and personalized treatment. We are here for you."
      : "Modern sağlık hizmetleri, deneyimli doktorlar ve kişiye özel tedavi. Sağlığınız için buradayız.",

    appointment: en ? "Book an Appointment" : "Randevu Oluştur",
    services: en ? "Our Services" : "Hizmetlerimiz",

    servicesText: en
      ? "We offer professional healthcare in many specialties."
      : "Birçok uzmanlık alanında profesyonel sağlık hizmeti sunuyoruz.",

    doctors: en ? "Our Doctors" : "Doktorlarımız",

    doctorsText: en
      ? "Meet our experienced healthcare professionals."
      : "Deneyimli sağlık ekibimizle tanışın.",

    about: en ? "About Our Clinic" : "Kliniğimiz Hakkında",

    aboutText: en
      ? "Smart Clinic combines modern technology with a patient-focused approach to make healthcare more accessible."
      : "Smart Clinic, modern teknolojiyi hasta odaklı yaklaşımla birleştirerek sağlık hizmetlerini daha erişilebilir hale getirir.",

    contact: en ? "Contact Us" : "Bizimle İletişime Geçin",
    formTitle: en ? "Request an Appointment" : "Randevu Talep Et",
    name: en ? "Full Name" : "Ad Soyad",
    email: en ? "Email Address" : "E-posta Adresi",
    phone: en ? "Phone Number" : "Telefon Numarası",
    message: en ? "Your Message" : "Mesajınız",
    send: en ? "Send Request" : "Talep Gönder",

    success: en
      ? "Your request has been received successfully."
      : "Randevu talebiniz başarıyla alındı.",
  };

  const services = [
    {
      icon: "♡",
      title: en ? "Cardiology" : "Kardiyoloji",
      desc: en ? "Heart health and examinations." : "Kalp sağlığı ve kontrolleri.",
    },
    {
      icon: "✚",
      title: en ? "General Medicine" : "Dahiliye",
      desc: en ? "General health examinations." : "Genel sağlık muayeneleri.",
    },
    {
      icon: "☼",
      title: en ? "Dermatology" : "Dermatoloji",
      desc: en ? "Skin health and treatment." : "Cilt sağlığı ve tedavisi.",
    },
    {
      icon: "✿",
      title: en ? "Pediatrics" : "Çocuk Sağlığı",
      desc: en ? "Healthcare for children." : "Çocuklara özel sağlık hizmetleri.",
    },
    {
      icon: "⌁",
      title: en ? "Neurology" : "Nöroloji",
      desc: en ? "Nervous system examinations." : "Sinir sistemi muayeneleri.",
    },
    {
      icon: "＋",
      title: en ? "Emergency Care" : "Acil Sağlık",
      desc: en ? "Support when you need it." : "İhtiyaç duyduğunuzda destek.",
    },
  ];

  const doctors = [
    {
      name: "Dr. Ayşe Demir",
      title: en ? "Cardiology Specialist" : "Kardiyoloji Uzmanı",
      image: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=500",
    },
    {
      name: "Dr. Mehmet Kaya",
      title: en ? "Internal Medicine Specialist" : "İç Hastalıkları Uzmanı",
      image: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=500",
    },
    {
      name: "Dr. Elif Yılmaz",
      title: en ? "Pediatrics Specialist" : "Çocuk Sağlığı Uzmanı",
      image: "https://images.unsplash.com/photo-1594824476967-48c8b964273f?w=500",
    },
  ];

  return (
    <main>
      <header className="site-header">
        <div className="container nav-container">
          <a href="#" className="logo">
            <span className="logo-icon">✚</span>
            Smart<span>Clinic</span>
          </a>

          <button
            className="menu-toggle"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
          >
            {menuOpen ? "✕" : "☰"}
          </button>

          <nav className={menuOpen ? "nav-links open" : "nav-links"}>
            {content.nav.map((item, index) => (
              <Link
                key={item}
                href={navPaths[index]}
                onClick={() => setMenuOpen(false)}
              >
                {item}
              </Link>
            ))}
          </nav>

          <div className="nav-actions">
            <button
              className="language-button"
              onClick={() =>
                setLanguage((current) => (current === "TR" ? "EN" : "TR"))
              }
              aria-label={en ? "Switch to Turkish" : "Switch to English"}
            >
              {language} ⇄
            </button>

            <a href="#appointment" className="btn btn-primary nav-appointment">
              {content.appointment}
            </a>
          </div>
        </div>
      </header>

      <section className="hero">
        <div className="container hero-grid">
          <div className="hero-content">
            <span className="eyebrow">
              ✦ {en ? "WELCOME TO SMART CLINIC" : "SMART CLINIC'E HOŞ GELDİNİZ"}
            </span>

            <h1>{content.title}</h1>
            <p>{content.description}</p>

            <div className="hero-buttons">
              <a href="#appointment" className="btn btn-primary">
                {content.appointment} <span>→</span>
              </a>

              <a href="#services" className="btn btn-outline">
                {en ? "Explore Services" : "Hizmetleri İncele"}
              </a>
            </div>

            <div className="hero-rating">
              <div className="rating-avatars">
                <span>👨🏻</span>
                <span>👩🏻</span>
                <span>👨🏽</span>
              </div>

              <div>
                <strong>1.200+</strong>
                <small>{en ? "Happy Patients" : "Mutlu Hasta"}</small>
              </div>
            </div>
          </div>

          <div className="hero-image-wrap">
            <img
              className="hero-image"
              src="https://images.unsplash.com/photo-1622902046580-2b47f47f5471?w=1000"
              alt={en ? "Doctor and patient in a modern clinic" : "Modern klinikte doktor ve hasta"}
            />

            <div className="hero-info-card">
              <span className="info-icon">✚</span>
              <div>
                <strong>{en ? "Professional Care" : "Profesyonel Bakım"}</strong>
                <small>{en ? "Your health matters" : "Sağlığınız bizim için önemli"}</small>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="stats">
        <div className="container stats-grid">
          <div>
            <strong>15+</strong>
            <span>{en ? "Expert Doctors" : "Uzman Doktor"}</span>
          </div>
          <div>
            <strong>10+</strong>
            <span>{en ? "Medical Services" : "Sağlık Hizmeti"}</span>
          </div>
          <div>
            <strong>1.2K+</strong>
            <span>{en ? "Happy Patients" : "Mutlu Hasta"}</span>
          </div>
          <div>
            <strong>12/7</strong>
            <span>{en ? "Patient Support" : "Hasta Desteği"}</span>
          </div>
        </div>
      </section>

      <section className="section" id="services">
        <div className="container">
          <div className="section-heading">
            <span>{en ? "WHAT WE OFFER" : "NELER SUNUYORUZ?"}</span>
            <h2>{content.services}</h2>
            <p>{content.servicesText}</p>
          </div>

          <div className="services-grid">
            {services.map((service) => (
              <article className="service-card card" key={service.title}>
                <div className="service-icon">{service.icon}</div>
                <h3>{service.title}</h3>
                <p>{service.desc}</p>
                <a href="#appointment">
                  {en ? "Learn More →" : "Detayları Gör →"}
                </a>
              </article>
            ))}
          </div>
        </div>
      </section>

      
<section className="section about-section" id="about">
  <div className="container about-grid">
    <div className="about-image">
      <img
        src="https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=900"
        alt={en ? "Healthcare professionals" : "Sağlık çalışanları"}
        loading="lazy"
      />

      <div className="about-badge">
        <strong>10+</strong>
        <span>{en ? "Years of Experience" : "Yıllık Deneyim"}</span>
      </div>
    </div>

    <div className="about-content">
      <span className="eyebrow">
        {en ? "GET TO KNOW US" : "BİZİ TANIYIN"}
      </span>

      <h2>
        {en ? "Healthcare with a Human Touch" : "Sağlıkta İnsan Odaklı Yaklaşım"}
      </h2>

      <p>
        {en
          ? "At Smart Clinic, we bring together modern technology and experienced professionals to provide reliable, accessible and patient-focused healthcare."
          : "Smart Clinic olarak modern teknolojiyi ve deneyimli sağlık ekibimizi bir araya getirerek güvenilir, erişilebilir ve hasta odaklı sağlık hizmetleri sunmayı amaçlıyoruz."}
      </p>

      <ul>
        <li>
          ✓ {en ? "Experienced healthcare professionals" : "Deneyimli sağlık ekibi"}
        </li>
        <li>
          ✓ {en ? "Modern medical technology" : "Modern tıbbi teknoloji"}
        </li>
        <li>
          ✓ {en ? "Patient-focused service" : "Hasta odaklı hizmet anlayışı"}
        </li>
      </ul>

      <Link href="/about" className="btn btn-primary">
        {en ? "Discover Our Clinic" : "Kliniğimizi Tanıyın"} →
      </Link>
    </div>
  </div>
</section>


      <section className="section" id="doctors">
        <div className="container">
          <div className="section-heading">
            <span>{en ? "OUR TEAM" : "UZMAN EKİBİMİZ"}</span>
            <h2>{content.doctors}</h2>
            <p>{content.doctorsText}</p>
          </div>

          <div className="doctors-grid">
            {doctors.map((doctor) => (
              <article className="doctor-card card" key={doctor.name}>
                <img src={doctor.image} alt={doctor.name} />

                <div className="doctor-info">
                  <h3>{doctor.name}</h3>
                  <p>{doctor.title}</p>
                  <a href="#appointment">
                    {en ? "Book Appointment →" : "Randevu Al →"}
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section appointment-section" id="appointment">
        <div className="container appointment-grid">
          <div className="appointment-text">
            <span className="eyebrow">
              {en ? "WE ARE HERE FOR YOU" : "SİZİN İÇİN BURADAYIZ"}
            </span>

            <h2>{content.formTitle}</h2>

            <p>
              {en
                ? "Fill out the form and our team will contact you."
                : "Formu doldurun, ekibimiz sizinle iletişime geçsin."}
            </p>

            <div className="contact-detail">
              ☎ <span>+90 242 000 00 00</span>
            </div>

            <div className="contact-detail">
              ✉ <span>info@smartclinic.com</span>
            </div>
          </div>

          <form
            className="appointment-form card"
            onSubmit={(event) => {
              event.preventDefault();
              setSubmitted(true);
              event.currentTarget.reset();
            }}
          >
            <h3>{content.formTitle}</h3>

            <label>
              {content.name}
              <input
                required
                minLength={3}
                placeholder={en ? "Your name" : "Adınız ve soyadınız"}
              />
            </label>

            <label>
              {content.email}
              <input
                required
                type="email"
                placeholder="example@email.com"
              />
            </label>

            <label>
              {content.phone}
              <input
                required
                type="tel"
                pattern="[0-9+() -]{10,}"
                placeholder="+90 5XX XXX XX XX"
              />
            </label>

            <label>
              {content.message}
              <textarea
                required
                minLength={5}
                rows={3}
                placeholder={
                  en ? "How can we help you?" : "Size nasıl yardımcı olabiliriz?"
                }
              />
            </label>

            <button className="btn btn-primary form-submit" type="submit">
              {content.send} →
            </button>

            {submitted && (
              <p className="success-message" role="status">
                {content.success}
              </p>
            )}
          </form>
        </div>
      </section>

      <footer className="site-footer" id="contact">
        <div className="container footer-grid">
          <div>
            <a href="#" className="logo footer-logo">
              <span className="logo-icon">✚</span>
              Smart<span>Clinic</span>
            </a>

            <p>
              {en
                ? "Modern healthcare for a healthier tomorrow."
                : "Daha sağlıklı bir yarın için modern sağlık hizmetleri."}
            </p>
          </div>

          <div>
            <h4>{en ? "Quick Links" : "Hızlı Bağlantılar"}</h4>
            <a href="#about">{en ? "About Us" : "Hakkımızda"}</a>
            <a href="#services">{en ? "Services" : "Hizmetler"}</a>
            <a href="#doctors">{en ? "Doctors" : "Doktorlarımız"}</a>
          </div>

          <div>
            <h4>{content.contact}</h4>
            <p>{en ? "Antalya, Turkey" : "Antalya, Türkiye"}</p>
            <p>info@smartclinic.com</p>
            <p>+90 242 000 00 00</p>
          </div>
        </div>

        <div className="footer-bottom">
          © 2026 Smart Clinic.{" "}
          {en ? "All rights reserved." : "Tüm hakları saklıdır."}
        </div>
      </footer>
    </main>
  );
}