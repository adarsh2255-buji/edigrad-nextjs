import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import GlobalStyles from "@/GlobalStyles";

export const metadata = {
  title: "Edigrad International — Personalized Online Education",
  description:
    "Edigrad International offers personalized online tuition for school, Plus One, Plus Two, B.Com, and UG/PG students. Discover your potential through learning.",
  icons: {
    icon: "/logo.png",
  },
  authors: [{ name: "Adarsh SR" }],
  keywords: [
    "Edigrad International",
    "online tuition",
    "personalized online education",
    "Plus One tuition",
    "Plus Two tuition",
    "B.Com online classes",
    "M.Com online coaching",
    "10th standard online tuition",
  ],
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
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
