import React from "react";

const Preloader = () => {
  return (
    <div className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-white">
      <img
        src="/logo.png"
        alt="Edigrad International Logo"
        className="w-16 h-auto rounded-full animate-bounce"
        onError={(e) => {
          e.target.src = "https://placehold.co/64x64/FEE2E2/DC2626?text=E";
          e.target.onerror = null;
        }}
      />
      <div className="flex flex-col items-center mt-4 text-center px-4">
        <span className="font-bold text-3xl text-red-700 font-cent tracking-wide">
          Edigrad International
        </span>
        <span className="text-lg text-neutral-800 italic mt-1 font-commercial">
          unlock your potential
        </span>
      </div>
    </div>
  );
};

export default Preloader;
