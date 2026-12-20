"use client";

import { useEffect, useState } from "react";
import Preloader from "@/components/Preloader";
import Hero from "@/components/Hero";
import Highlights from "@/components/Highlights";
import Offer from "@/components/Offer";
import WhyEdigrad from "@/components/WhyEdigrad";
import About from "@/components/About";
import Founder from "@/components/Founder";
import Testimonial from "@/components/Testimonial";
import CtaBanner from "@/components/CtaBanner";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";

export default function Home() {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 2500);

    return () => clearTimeout(timer);
  }, []);

  if (isLoading) {
    return <Preloader />;
  }

  return (
    <div className="fade-in-site">
      <Hero />
      <Highlights />
      <Offer />
      <WhyEdigrad />
      <About />
      <Founder />
      <Testimonial />
      <CtaBanner />
      <FloatingWhatsApp />
    </div>
  );
}
