import React from "react";
import { ArrowRight, BookOpen } from "lucide-react";

const DEMO_FORM_URL =
  "https://docs.google.com/forms/d/e/1FAIpQLScYS2k4V4odwY_Z-P5vpN7EADN3gN9-4vcwa6-IOR6JlbWlPw/viewform?pli=1";

const Hero = () => {
  return (
    <section className="bg-[#faf9f7] border-b border-stone-200">
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 py-14 sm:py-20 lg:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Text Column */}
          <div className="lg:col-span-6 text-left">
            <div className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.14em] uppercase text-red-700 mb-5 hero-fade-in">
              <span className="w-6 h-[2px] bg-red-600 inline-block" />
              Personalized Online Tuition
            </div>

            <h1
              className="text-4xl sm:text-5xl lg:text-[56px] font-semibold text-neutral-900 leading-[1.1] tracking-tight mb-6 hero-fade-in"
              style={{ fontFamily: "var(--font-serif-display)" }}
            >
              Discover Your Potential{" "}
              <span className="text-red-700">Through Learning</span>
            </h1>

            <p className="text-base sm:text-lg text-neutral-600 leading-relaxed max-w-xl mb-8 hero-fade-in-delay">
              At Edigrad International, we guide students from high school to
              postgraduate studies with calm, structured, one-on-one and
              small-group online tuition built around each learner&apos;s pace.
            </p>

            <div className="flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-4 hero-fade-in-delay-2">
              <a
                href={DEMO_FORM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-red-600 text-white px-7 py-3.5 rounded-md font-semibold text-[15px] hover:bg-red-700 transition-colors inline-flex items-center justify-center gap-2"
              >
                Register for a Free Demo
                <ArrowRight size={18} />
              </a>
              <a
                href="#courses"
                className="border border-stone-300 bg-white text-neutral-800 px-6 py-3.5 rounded-md font-medium text-[15px] hover:border-red-600 hover:text-red-700 transition-colors inline-flex items-center justify-center gap-2"
              >
                <BookOpen size={17} />
                Explore Programs
              </a>
            </div>
          </div>

          {/* Photo Column */}
          <div className="lg:col-span-6 hero-fade-in-delay">
            <div className="relative">
              <div className="overflow-hidden rounded-lg border border-stone-200 bg-white">
                <img
                  src="/images/hero-learning.jpg"
                  alt="Student attending an interactive online tuition class and taking notes"
                  className="w-full h-[320px] sm:h-[400px] lg:h-[440px] object-cover"
                  onError={(e) => {
                    e.currentTarget.src =
                      "https://placehold.co/800x600/FEF2F2/B91C1C?text=Edigrad+International";
                  }}
                />
              </div>
              <div className="mt-3 flex items-center justify-between text-xs text-neutral-500">
                <span>Live interactive sessions &middot; Individual doubt clearance</span>
                <span className="font-medium text-red-700">School &middot; UG &middot; PG</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
