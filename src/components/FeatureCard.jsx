import React from "react";

const FeatureCard = React.forwardRef(
  ({ number, icon, title, text, className = "", style }, ref) => (
    <div
      ref={ref}
      style={style}
      className={`${className} p-7 sm:p-8 border-r border-b border-stone-200 flex flex-col h-full`}
    >
      <div className="flex items-center justify-between mb-5">
        <div className="w-10 h-10 rounded-md bg-red-50 text-red-700 flex items-center justify-center">
          {icon}
        </div>
        <span className="text-xs font-semibold tracking-widest text-neutral-400">
          {number}
        </span>
      </div>
      <h3 className="text-lg font-semibold text-neutral-900 mb-2">{title}</h3>
      <p className="text-sm text-neutral-600 leading-relaxed">{text}</p>
    </div>
  )
);

FeatureCard.displayName = "FeatureCard";

export default FeatureCard;
