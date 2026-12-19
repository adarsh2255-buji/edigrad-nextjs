import React from "react";
import AnimateOnScroll from "@/customHooks/AnimateOnScroll";
import { Atom, Calculator, Dna, FlaskConical } from "lucide-react";
import SubjectCard from "./SubjectCard";

const subjects = [
  { icon: Calculator, subject: "Mathematics" },
  { icon: Atom, subject: "Physics" },
  { icon: FlaskConical, subject: "Chemistry" },
  { icon: Dna, subject: "Biology" },
];

const SecondarySubjects = () => {
  return (
    <section className="bg-white pb-20 sm:pb-24 border-b border-stone-200">
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
        <AnimateOnScroll>
          <div className="bg-[#faf9f7] border border-stone-200 rounded-lg p-7 sm:p-10 lg:p-12">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
              <div>
                <div className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.14em] uppercase text-red-700 mb-2">
                  <span className="w-5 h-[2px] bg-red-600 inline-block" />
                  High School Foundation
                </div>
                <h3
                  className="text-2xl sm:text-3xl font-semibold text-neutral-900 tracking-tight"
                  style={{ fontFamily: "var(--font-serif-display)" }}
                >
                  Special Class for Class 8, 9, 10
                </h3>
              </div>
              <p className="text-sm sm:text-[15px] text-neutral-600 max-w-sm">
                Building strong conceptual fundamentals for high school students.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
              {subjects.map((item, idx) => (
                <AnimateOnScroll key={item.subject} delay={idx * 70}>
                  <SubjectCard
                    icon={<item.icon size={20} strokeWidth={1.8} className="text-red-700" />}
                    subject={item.subject}
                  />
                </AnimateOnScroll>
              ))}
            </div>
          </div>
        </AnimateOnScroll>
      </div>
    </section>
  );
};

export default SecondarySubjects;
