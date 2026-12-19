import React from "react";

const SubjectCard = React.forwardRef(
  ({ icon, subject, className = "", style }, ref) => (
    <div
      ref={ref}
      style={style}
      className={`${className} bg-white px-5 py-4 rounded-md border border-stone-200 flex items-center gap-4 hover:border-red-300 transition-colors`}
    >
      <div className="w-10 h-10 rounded-md bg-red-50 flex items-center justify-center shrink-0">
        {icon}
      </div>
      <h4 className="text-base font-semibold text-neutral-900">{subject}</h4>
    </div>
  )
);

SubjectCard.displayName = "SubjectCard";

export default SubjectCard;
