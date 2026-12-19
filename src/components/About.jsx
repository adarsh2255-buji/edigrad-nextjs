import React from "react";
import AnimateOnScroll from "../customHooks/AnimateOnScroll";

const About = () => {
  return (
    <section
      id="about"
      className="bg-white py-20 sm:py-24 border-b border-stone-200"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Image */}
          <div className="lg:col-span-6">
            <AnimateOnScroll>
              <div className="overflow-hidden rounded-lg border border-stone-200 bg-stone-50">
                <img
                  src="/images/vision-study.jpg"
                  alt="Tutor guiding a student through personalized study notes"
                  className="w-full h-[320px] sm:h-[380px] lg:h-[420px] object-cover"
                  onError={(e) => {
                    e.currentTarget.src =
                      "https://placehold.co/800x600/FEF2F2/B91C1C?text=Our+Vision";
                  }}
                />
              </div>
            </AnimateOnScroll>
          </div>

          {/* Copy */}
          <div className="lg:col-span-6">
            <AnimateOnScroll delay={100}>
              <div>
                <div className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.14em] uppercase text-red-700 mb-3">
                  <span className="w-5 h-[2px] bg-red-600 inline-block" />
                  About Edigrad International
                </div>
                <h2
                  className="text-3xl sm:text-4xl font-semibold text-neutral-900 tracking-tight mb-6"
                  style={{ fontFamily: "var(--font-serif-display)" }}
                >
                  Our Vision
                </h2>
                <p className="text-base sm:text-[17px] text-neutral-700 leading-[1.8] mb-6">
                  At Edigrad International, we are committed to transforming
                  educational experiences through innovation, academic
                  excellence, and personalized learning. Our mission is to
                  foster intellectual growth, strengthen individual capabilities,
                  and empower learners with the knowledge, skills, and
                  confidence to thrive in an ever-evolving world. Through
                  exceptional teaching standards and a learner-centred approach,
                  we create enriching educational opportunities that encourage
                  curiosity, creativity, and critical thinking. We aspire to
                  unlock every student&apos;s full potential, inspire lifelong
                  learning, and guide them towards meaningful achievements and a
                  successful future.
                </p>
                <div className="pt-5 border-t border-stone-200 flex flex-wrap gap-x-8 gap-y-2 text-sm text-neutral-600">
                  <span className="font-medium text-neutral-900">
                    Learner-Centred Approach
                  </span>
                  <span className="font-medium text-neutral-900">
                    Academic Excellence
                  </span>
                  <span className="font-medium text-neutral-900">
                    Lifelong Learning
                  </span>
                </div>
              </div>
            </AnimateOnScroll>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
