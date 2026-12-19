import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import GlobalStyles from "@/GlobalStyles";
import Script from "next/script";

export const metadata = {
  metadataBase: new URL("https://www.edigrad.com"),
  title: "Edigrad International — Personalized Online Education",
  description:
    "Edigrad International offers expert online tuition for Class 8-10, Plus One, Plus Two, B.Com, and UG/PG students. Flexible, personalized learning.",
  keywords: [
    "Edigrad International",
    "Online tuition",
    "Personalized online education",
    "Plus Two commerce online tuition",
    "B.Com online classes",
    "Class 10 online tuition",
    "Accountancy online tuition",
  ],
  authors: [{ name: "Adarsh SR" }],
  icons: {
    icon: [
      { url: "/favicon.ico", size: "any" },
      { url: "/logo.png", type: "image/png" },
    ],
  },
  openGraph: {
    title: "Edigrad International — Personalized Online Education",
    description:
      "Live online tuition for Class 8-10, +1, +2, B.Com and PG students. High-quality learning from expert tutors.",
    url: "https://www.edigrad.com",
    siteName: "Edigrad International",
    images: [
      {
        url: "/logo.png",
        width: 1200,
        height: 630,
        alt: "Edigrad International Preview",
      },
    ],
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Edigrad International",
    description:
      "Personalized online education for school, Plus One, Plus Two and degree students.",
    images: ["/logo.png"],
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Manrope:wght@500;600;700&family=Source+Serif+4:opsz,wght@8..60,500;8..60,600;8..60,700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="bg-white text-[#171717]">
        <GlobalStyles />
        <Header />
        <script type="application/ld+json">
          {`
{
  "@context": "https://schema.org",
  "@type": "EducationalOrganization",
  "name": "Edigrad International",
  "url": "https://www.edigrad.com",
  "logo": "https://www.edigrad.com/logo.png",
  "description": "Edigrad International offers expert online tuition for Class 8-10, Plus One, Plus Two, B.Com, and UG/PG students.",
  "sameAs": [
    "https://www.facebook.com/share/16YThqNm5P/",
    "https://www.instagram.com/edigradinternational/",
    "https://www.linkedin.com/in/edigrad-international-436659386/?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app"
  ],
  "contactPoint": {
    "@type": "ContactPoint",
    "contactType": "customer support",
    "email": "edigradinternational@gmail.com"
  }
}
`}
        </script>

        <main>{children}</main>
        <Footer />

        <Script async src="https://www.googletagmanager.com/gtag/js?id=G-WK4M83EEE1" />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
    window.dataLayer = window.dataLayer || [];
    function gtag(){dataLayer.push(arguments);}
    gtag('js', new Date());
    gtag('config', 'G-WK4M83EEE1');
  `}
        </Script>
      </body>
    </html>
  );
}
