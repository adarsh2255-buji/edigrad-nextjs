import React from "react";
import { ArrowRight } from "lucide-react";
import AnimateOnScroll from "../customHooks/AnimateOnScroll";

const DEMO_FORM_URL =
  "https://docs.google.com/forms/d/e/1FAIpQLScYS2k4V4odwY_Z-P5vpN7EADN3gN9-4vcwa6-IOR6JlbWlPw/viewform?pli=1";

const CtaBanner = () => {
  return (
    <section className="bg-red-700 text-white">
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 py-16 sm:py-20">
        <AnimateOnScroll>
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8">
            <div className="max-w-2xl">
              <h2
                className="text-3xl sm:text-4xl font-semibold tracking-tight mb-3"
                style={{ fontFamily: "var(--font-serif-display)" }}
              >
                Ready to start learning with us?
              </h2>
              <p className="text-base sm:text-lg text-red-100 leading-relaxed">
                Register for a free, no-obligation live demo session and
                experience personalized tuition with our faculty firsthand.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 shrink-0">
              <a
                href={DEMO_FORM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-white text-red-700 px-7 py-3.5 rounded-md font-semibold text-[15px] hover:bg-stone-100 transition-colors inline-flex items-center justify-center gap-2"
              >
                Register for a Live Demo
                <ArrowRight size={18} />
              </a>
              <a
                href="https://wa.me/918281255562"
                target="_blank"
                rel="noopener noreferrer"
                className="border border-red-300 text-white px-6 py-3.5 rounded-md font-medium text-[15px] hover:bg-red-800 transition-colors inline-flex items-center justify-center"
              >
                Talk on WhatsApp
              </a>
            </div>
          </div>
        </AnimateOnScroll>
      </div>
    </section>
  );
};

export default CtaBanner;
