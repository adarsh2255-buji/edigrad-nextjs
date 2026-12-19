import React from "react";
import { Star } from "lucide-react";

const TestimonialCard = ({ quote, author, role, stars = 5 }) => (
  <article className="bg-white p-7 sm:p-8 rounded-lg border border-stone-200 h-full w-full flex flex-col justify-between">
    <div>
      <div className="flex items-center gap-0.5 mb-5" aria-label={`${stars} out of 5 stars`}>
        {Array(stars)
          .fill(0)
          .map((_, i) => (
            <Star
              key={i}
              className="w-4 h-4 text-amber-500 fill-amber-500"
            />
          ))}
      </div>
      <p className="text-[15px] text-neutral-700 leading-[1.75] mb-7">
        &ldquo;{quote}&rdquo;
      </p>
    </div>

    <div className="pt-4 border-t border-stone-100">
      <p className="font-semibold text-neutral-900 text-[15px]">{author}</p>
      <p className="text-sm text-red-700 mt-0.5">{role}</p>
    </div>
  </article>
);

export default TestimonialCard;
