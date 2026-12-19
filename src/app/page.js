"use client";

import { useEffect, useState } from "react";
import Preloader from "@/components/Preloader";
import Hero from "@/components/Hero";
import Highlights from "@/components/Highlights";
import Offer from "@/components/Offer";
import SecondarySubjects from "@/components/SecondarySubjects";
import WhyEdigrad from "@/components/WhyEdigrad";
import About from "@/components/About";
import Founder from "@/components/Founder";
import Testimonial from "@/components/Testimonial";
import CtaBanner from "@/components/CtaBanner";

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
      <SecondarySubjects />
      <WhyEdigrad />
      <About />
      <Founder />
      <Testimonial />
      <CtaBanner />
    </div>
  );
}
