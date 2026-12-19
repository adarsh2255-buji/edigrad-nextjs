import React from "react";
import { Check } from "lucide-react";
import AnimateOnScroll from "../customHooks/AnimateOnScroll";

const OfferCard = ({ number, icon: Icon, title, desc, items, delay = 0 }) => {
  return (
    <AnimateOnScroll delay={delay}>
      <article className="bg-white border border-stone-200 border-t-2 border-t-red-600 rounded-lg p-7 sm:p-8 h-full flex flex-col transition-colors hover:border-stone-300">
        <div className="flex items-center justify-between mb-6">
          <div className="w-11 h-11 rounded-md bg-red-50 text-red-700 flex items-center justify-center">
            <Icon size={21} strokeWidth={1.8} />
          </div>
          <span className="text-xs font-semibold tracking-widest text-neutral-400">
            {number}
          </span>
        </div>

        <h3
          className="text-xl sm:text-[22px] font-semibold text-neutral-900 mb-2 leading-snug"
          style={{ fontFamily: "var(--font-serif-display)" }}
        >
          {title}
        </h3>
        <p className="text-sm text-neutral-600 mb-6 pb-5 border-b border-stone-100 leading-relaxed">
          {desc}
        </p>

        <ul className="space-y-2.5 flex-1">
          {items.map((item, index) => (
            <li
              key={index}
              className="flex items-start gap-2.5 text-sm text-neutral-700 leading-snug"
            >
              <Check
                size={16}
                strokeWidth={2.2}
                className="text-red-600 shrink-0 mt-0.5"
              />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </article>
    </AnimateOnScroll>
  );
};

export default OfferCard;
