
import "./globals.css";

export const metadata = {
  title: {
    default: "Akıllı Klinik | Modern Sağlık Hizmetleri",
    template: "%s | Akıllı Klinik",
  },
  description:
    "Akıllı Klinik ile modern sağlık hizmetleri, uzman doktorlar ve hasta odaklı sağlık çözümlerini keşfedin. Sağlığınız bizim önceliğimiz.",
  keywords: [
    "Akıllı Klinik",
    "sağlık hizmetleri",
    "uzman doktor",
    "online randevu",
    "Antalya klinik",
    "modern sağlık",
  ],
  authors: [{ name: "Akıllı Klinik" }],
  creator: "Akıllı Klinik",
  openGraph: {
    title: "Akıllı Klinik | Sağlığınız Bizim Önceliğimiz",
    description:
      "Modern sağlık hizmetleri ve deneyimli doktorlarla tanışın.",
    type: "website",
    locale: "tr_TR",
    siteName: "Akıllı Klinik",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#176b87",
};

const structuredData = {
  "@context": "https://schema.org",
  "@type": "MedicalOrganization",
  name: "Akıllı Klinik",
  description:
    "Modern sağlık hizmetleri ve hasta odaklı sağlık çözümleri sunan örnek klinik web projesi.",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Antalya",
    addressCountry: "TR",
  },
  availableLanguage: ["Turkish", "English"],
};

export default function RootLayout({ children }) {
  return (
    <html lang="tr">
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(structuredData),
          }}
        />
        {children}
      </body>
    </html>
  );
}
