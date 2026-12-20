"use client";
import React, { useEffect, useState } from "react";

const WHATSAPP_NUMBER = "919846434978";
const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}`;

const FloatingWhatsApp = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const showButton = () => setIsVisible(true);

    if (document.readyState === "complete") {
      const frame = requestAnimationFrame(showButton);
      return () => cancelAnimationFrame(frame);
    }

    window.addEventListener("load", showButton, { once: true });
    return () => window.removeEventListener("load", showButton);
  }, []);

  if (!isVisible) return null;

  return (
    <a
      href={WHATSAPP_URL}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      title="Chat on WhatsApp"
      className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-40 inline-flex items-center justify-center rounded-full drop-shadow-md hover:drop-shadow-lg hover:scale-105 active:scale-95 transition-all duration-200 fade-in-site focus:outline-none focus-visible:ring-2 focus-visible:ring-green-600 focus-visible:ring-offset-2"
    >
      <img
        src="/whatsapp-icon.svg"
        alt="Chat on WhatsApp"
        className="w-12 h-12 sm:w-14 sm:h-14 md:w-15 md:h-15 object-contain select-none"
      />
    </a>
  );
};

export default FloatingWhatsApp;
