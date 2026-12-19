import React from "react";
import offerData from "../data/offerData";
import OfferCard from "./OfferCard";
import AnimateOnScroll from "../customHooks/AnimateOnScroll";

const Offer = () => {
  return (
    <section id="courses" className="bg-white py-20 sm:py-24 border-b border-stone-200">
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
        <AnimateOnScroll>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.14em] uppercase text-red-700 mb-3">
                <span className="w-5 h-[2px] bg-red-600 inline-block" />
                Academic Programs
              </div>
              <h2
                className="text-3xl sm:text-4xl font-semibold text-neutral-900 tracking-tight"
                style={{ fontFamily: "var(--font-serif-display)" }}
              >
                What We Offer
              </h2>
            </div>
            <p className="text-base text-neutral-600 max-w-md leading-relaxed">
              Structured, syllabus-aligned tuition across higher secondary,
              undergraduate, and postgraduate levels.
            </p>
          </div>
        </AnimateOnScroll>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {offerData.map((card, index) => (
            <OfferCard
              key={card.title}
              number={String(index + 1).padStart(2, "0")}
              icon={card.icon}
              title={card.title}
              desc={card.desc}
              items={card.items}
              delay={index * 100}
            />
          ))}
        </div>

        <AnimateOnScroll delay={150}>
          <div className="mt-10 bg-[#faf9f7] border border-stone-200 rounded-lg px-6 py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <p className="text-sm sm:text-[15px] text-neutral-700">
              Looking for Class 10 foundation support or a custom subject plan?{" "}
              <span className="text-neutral-900 font-medium">
                We tailor batches around every learner&apos;s academic needs.
              </span>
            </p>
            <a
              href="https://wa.me/918281255562"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm font-semibold text-red-700 hover:text-red-800 whitespace-nowrap underline underline-offset-4"
            >
              Enquire on WhatsApp &rarr;
            </a>
          </div>
        </AnimateOnScroll>
      </div>
    </section>
  );
};

export default Offer;
