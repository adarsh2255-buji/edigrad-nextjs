"use client";
import React, { useState } from "react";
import { Menu, X } from "lucide-react";

const DEMO_FORM_URL =
  "https://docs.google.com/forms/d/e/1FAIpQLScYS2k4V4odwY_Z-P5vpN7EADN3gN9-4vcwa6-IOR6JlbWlPw/viewform?pli=1";

const Header = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navItems = [
    { name: "Home", href: "#" },
    { name: "Programs", href: "#courses" },
    { name: "Why Edigrad", href: "#why-us" },
    { name: "Vision", href: "#about" },
    { name: "Reviews", href: "#testimonials" },
    { name: "Contact", href: "#contact" },
  ];

  return (
    <header className="bg-white border-t-[3px] border-t-red-700 border-b border-b-stone-200 sticky top-0 z-50">
      <nav className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 h-20 flex justify-between items-center">
        {/* Brand */}
        <a href="#" className="flex items-center gap-3 shrink-0">
          <img
            src="/logo.png"
            alt="Edigrad International Logo"
            className="w-11 h-11 object-contain"
            onError={(e) => {
              e.target.src = "https://placehold.co/44x44/FEE2E2/DC2626?text=E";
              e.target.onerror = null;
            }}
          />
          <div className="flex flex-col leading-none">
            <span className="font-bold text-lg sm:text-xl text-red-600 font-cent tracking-tight">
              Edigrad International
            </span>
            <span className="text-[15px] sm:text-[16px] text-neutral-800 italic font-commercial leading-tight mt-0.5">
              unlock your potential
            </span>
          </div>
        </a>

        {/* Desktop Navigation */}
        <div className="hidden lg:flex items-center gap-7">
          {navItems.map((item) => (
            <a
              key={item.name}
              href={item.href}
              className="text-sm font-medium text-neutral-700 hover:text-red-700 transition-colors"
              style={{ fontFamily: "var(--font-nav)" }}
            >
              {item.name}
            </a>
          ))}
          <a
            href={DEMO_FORM_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-red-600 text-white px-5 py-2.5 rounded-md text-sm font-semibold hover:bg-red-700 transition-colors"
          >
            Book Free Demo
          </a>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="lg:hidden p-2 rounded-md text-neutral-800 hover:bg-stone-100 transition-colors"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          aria-label="Toggle menu"
          aria-expanded={isMobileMenuOpen}
        >
          {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="lg:hidden bg-white border-t border-stone-200 px-5 py-4 space-y-1">
          {navItems.map((item) => (
            <a
              key={item.name}
              href={item.href}
              className="block py-2.5 text-[15px] font-medium text-neutral-800 hover:text-red-700 border-b border-stone-100 last:border-b-0"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              {item.name}
            </a>
          ))}
          <div className="pt-3">
            <a
              href={DEMO_FORM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="block w-full text-center bg-red-600 text-white px-5 py-3 rounded-md text-sm font-semibold hover:bg-red-700 transition-colors"
            >
              Register for Free Demo
            </a>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;
