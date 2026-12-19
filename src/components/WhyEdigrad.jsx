import React from "react";
import { BookOpen, Award, Laptop, Target, Users, Compass } from "lucide-react";
import FeatureCard from "./FeatureCard";
import AnimateOnScroll from "../customHooks/AnimateOnScroll";

const DEMO_FORM_URL =
  "https://docs.google.com/forms/d/e/1FAIpQLScYS2k4V4odwY_Z-P5vpN7EADN3gN9-4vcwa6-IOR6JlbWlPw/viewform?pli=1";

const features = [
  {
    number: "01",
    icon: <Award size={20} strokeWidth={1.8} />,
    title: "Updated Curriculum",
    text: "Always aligned with the latest syllabus, textbook revisions, and board or university exam patterns.",
  },
  {
    number: "02",
    icon: <Laptop size={20} strokeWidth={1.8} />,
    title: "Flexible Online Learning",
    text: "Attend live interactive sessions from home with timings coordinated around school and college schedules.",
  },
  {
    number: "03",
    icon: <Target size={20} strokeWidth={1.8} />,
    title: "Mock Tests & Tracking",
    text: "Regular chapter-wise assessments and performance reviews to keep students and parents informed.",
  },
  {
    number: "04",
    icon: <BookOpen size={20} strokeWidth={1.8} />,
    title: "Concept-First Approach",
    text: "We build genuine understanding from the basics up instead of relying on rote memorization.",
  },
  {
    number: "05",
    icon: <Users size={20} strokeWidth={1.8} />,
    title: "Expert Faculty",
    text: "Learn directly from experienced, approachable educators who take time to clear every doubt.",
  },
  {
    number: "06",
    icon: <Compass size={20} strokeWidth={1.8} />,
    title: "Personalized Journey",
    text: "Our teaching plan adapts to each student's strengths, pace, and academic goals.",
  },
];

const WhyEdigrad = () => {
  return (
    <section
      id="why-us"
      className="bg-[#faf9f7] py-20 sm:py-24 border-b border-stone-200"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          {/* Sticky Editorial Intro */}
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-28">
              <div className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.14em] uppercase text-red-700 mb-3">
                <span className="w-5 h-[2px] bg-red-600 inline-block" />
                Why Edigrad
              </div>
              <h2
                className="text-3xl sm:text-4xl font-semibold text-neutral-900 tracking-tight leading-tight mb-5"
                style={{ fontFamily: "var(--font-serif-display)" }}
              >
                Thoughtful teaching built around the student
              </h2>
              <p className="text-base text-neutral-600 leading-relaxed mb-7">
                Good tuition is never one-size-fits-all. We focus on steady
                understanding, personal attention, and consistent mentorship so
                students grow confident in every subject.
              </p>
              <a
                href={DEMO_FORM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center text-sm font-semibold text-red-700 hover:text-red-800 border-b border-red-600 pb-0.5 transition-colors"
              >
                Book a free demo class &rarr;
              </a>
            </div>
          </div>

          {/* Hairline-Ruled Feature Grid */}
          <div className="lg:col-span-8">
            <div className="grid grid-cols-1 sm:grid-cols-2 border-t border-l border-stone-200 bg-white">
              {features.map((feat, idx) => (
                <AnimateOnScroll key={feat.number} delay={(idx % 2) * 80}>
                  <FeatureCard
                    number={feat.number}
                    icon={feat.icon}
                    title={feat.title}
                    text={feat.text}
                  />
                </AnimateOnScroll>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyEdigrad;
