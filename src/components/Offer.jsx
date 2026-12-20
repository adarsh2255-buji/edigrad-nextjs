import React from "react";
import offerData from "../data/offerData";
import OfferCard from "./OfferCard";
import AnimateOnScroll from "../customHooks/AnimateOnScroll";

const DEMO_FORM_URL =
  "https://docs.google.com/forms/d/e/1FAIpQLScYS2k4V4odwY_Z-P5vpN7EADN3gN9-4vcwa6-IOR6JlbWlPw/viewform?pli=1";

const Offer = () => {
  return (
    <section
      id="courses"
      className="bg-white py-20 sm:py-24 border-b border-stone-200"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
        <AnimateOnScroll>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.14em] uppercase text-red-700 mb-3">
                <span className="w-5 h-[2px] bg-red-600 inline-block" />
                Educational Stages
              </div>
              <h2
                className="text-3xl sm:text-4xl font-semibold text-neutral-900 tracking-tight"
                style={{ fontFamily: "var(--font-serif-display)" }}
              >
                What We Offer
              </h2>
            </div>
            <p className="text-base text-neutral-600 max-w-md leading-relaxed">
              Structured, personalized tuition guiding learners from early
              childhood foundations right through postgraduate study.
            </p>
          </div>
        </AnimateOnScroll>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
          {offerData.map((stage, index) => (
            <OfferCard
              key={stage.title}
              number={stage.number}
              level={stage.level}
              title={stage.title}
              subtitle={stage.subtitle}
              desc={stage.desc}
              image={stage.image}
              alt={stage.alt}
              delay={(index % 3) * 80}
            />
          ))}
        </div>

        <AnimateOnScroll delay={120}>
          <div className="mt-14 pt-8 border-t border-stone-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <p className="text-sm sm:text-[15px] text-neutral-600">
              Unsure which programme suits the student best?{" "}
              <span className="text-neutral-900 font-medium">
                Talk to our academic team for a personalized study plan.
              </span>
            </p>
            <div className="flex items-center gap-5 shrink-0">
              <a
                href={DEMO_FORM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm font-semibold text-red-700 hover:text-red-800 border-b border-red-600 pb-0.5 transition-colors whitespace-nowrap"
              >
                Book a free demo &rarr;
              </a>
            </div>
          </div>
        </AnimateOnScroll>
      </div>
    </section>
  );
};

export default Offer;
