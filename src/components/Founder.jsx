import React from "react";
import { Quote } from "lucide-react";
import AnimateOnScroll from "../customHooks/AnimateOnScroll";

const founders = [
  {
    initials: "NV",
    name: "Nithin Varghese",
    role: "Co-Founder & CEO",
    qualifications: "Bcom Tax, Cooperation, M.com Finance",
    message:
      "Edigrad is committed to unlocking every learner’s potential through personalized education, innovative resources, and expert guidance. We create adaptive learning experiences that nurture individual strengths, foster excellence, and empower every student to achieve their aspirations.",
  },
  {
    initials: "JKS",
    name: "Jyothish KS",
    role: "Co-Founder & Head of Academics",
    qualifications: "Bcom Tax, MBA Finance",
    message:
      "Our mission is to translate ambitions into excellence through educational innovation and academic distinction. At Edigrad International, we are dedicated to empowering learners, cultivating intellectual potential, and shaping accomplished individuals for a future of limitless opportunities.",
  },
  {
    initials: "RS",
    name: "Robin Skaria",
    role: "Co-Founder and Managing Partner",
    qualifications: "B.com, M.com Finance, CMA Finalist",
    message:
      "Our mission is to transform aspirations into achievements through excellence in education and personalized learning. At Edigrad International, we go beyond traditional education to shape brighter futures, empower individuals, and inspire lifelong success.",
  },
];

const Founder = () => {
  return (
    <section
      id="founders"
      className="bg-[#faf9f7] py-20 sm:py-24 border-b border-stone-200"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
        <AnimateOnScroll>
          <div className="max-w-2xl mb-14">
            <div className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.14em] uppercase text-red-700 mb-3">
              <span className="w-5 h-[2px] bg-red-600 inline-block" />
              Leadership
            </div>
            <h2
              className="text-3xl sm:text-4xl font-semibold text-neutral-900 tracking-tight"
              style={{ fontFamily: "var(--font-serif-display)" }}
            >
              From Our Founders
            </h2>
          </div>
        </AnimateOnScroll>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {founders.map((founder, idx) => (
            <AnimateOnScroll key={founder.name} delay={idx * 100}>
              <article className="bg-white border border-stone-200 rounded-lg p-7 sm:p-8 flex flex-col justify-between h-full">
                <div>
                  <Quote
                    size={26}
                    strokeWidth={1.6}
                    className="text-red-600 mb-5"
                  />
                  <p className="text-[15px] text-neutral-700 leading-[1.75] mb-8">
                    &ldquo;{founder.message}&rdquo;
                  </p>
                </div>

                <div className="pt-5 border-t border-stone-100 flex items-center gap-4">
                  <div
                    className="w-12 h-12 rounded-full bg-red-50 border border-red-200 text-red-700 font-semibold text-sm flex items-center justify-center shrink-0"
                    aria-hidden="true"
                  >
                    {founder.initials}
                  </div>
                  <div className="min-w-0">
                    <h3 className="text-base font-semibold text-neutral-900 leading-snug">
                      {founder.name}
                    </h3>
                    <p className="text-sm font-medium text-red-700">
                      {founder.role}
                    </p>
                    <p className="text-xs text-neutral-500 mt-0.5">
                      {founder.qualifications}
                    </p>
                  </div>
                </div>
              </article>
            </AnimateOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Founder;
