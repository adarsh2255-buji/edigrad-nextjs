import React from "react";

const items = [
  {
    title: "Individual Attention",
    detail: "One-to-one guidance tailored to every student's pace",
  },
  {
    title: "Flexible Timings",
    detail: "Class schedules that fit school and college routines",
  },
  {
    title: "Dedicated Mentors",
    detail: "Experienced faculty focused on clear fundamentals",
  },
  {
    title: "Regular Assessment",
    detail: "Periodic mock tests and honest progress tracking",
  },
];

const Highlights = () => {
  return (
    <section className="bg-white border-b border-stone-200">
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-stone-200">
          {items.map((item, idx) => (
            <div key={idx} className="py-7 sm:px-6 first:sm:pl-0 last:sm:pr-0">
              <p className="text-sm font-semibold text-neutral-900 mb-1">
                {item.title}
              </p>
              <p className="text-sm text-neutral-600 leading-relaxed">
                {item.detail}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Highlights;
