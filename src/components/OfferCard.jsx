import React from "react";
import AnimateOnScroll from "../customHooks/AnimateOnScroll";

const OfferCard = ({
  number,
  level,
  title,
  desc,
  image,
  alt,
  delay = 0,
}) => {
  return (
    <AnimateOnScroll delay={delay}>
      <article className="group flex flex-col h-full border-b border-stone-200 hover:border-red-600 pb-6 transition-colors duration-300">
        <div className="aspect-[16/10] w-full overflow-hidden rounded-md border border-stone-200 bg-stone-100 mb-5">
          <img
            src={image}
            alt={alt}
            loading="lazy"
            className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
            onError={(e) => {
              e.currentTarget.src = `https://placehold.co/640x400/FAF9F7/B91C1C?text=${encodeURIComponent(
                title
              )}`;
            }}
          />
        </div>

        <div className="flex items-center justify-between text-xs mb-2">
          <span className="font-semibold tracking-[0.08em] uppercase text-red-700">
            {level}
          </span>
          <span className="font-medium tracking-widest text-neutral-400">
            {number}
          </span>
        </div>

        <h3
          className="text-xl sm:text-[22px] font-semibold text-neutral-900 leading-snug mb-2 group-hover:text-red-700 transition-colors"
          style={{ fontFamily: "var(--font-serif-display)" }}
        >
          {title}
        </h3>

        <p className="text-sm text-neutral-600 leading-relaxed flex-1">
          {desc}
        </p>
      </article>
    </AnimateOnScroll>
  );
};

export default OfferCard;
