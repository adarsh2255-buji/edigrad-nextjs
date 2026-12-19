const GlobalStyles = () => (
  <style>{`
    /* --- Subtle editorial scroll-reveal --- */
    .scroll-fade-in {
      opacity: 0;
      transform: translateY(18px);
      transition: opacity 0.6s ease-out, transform 0.6s ease-out;
    }

    .scroll-fade-in.is-visible {
      opacity: 1;
      transform: translateY(0);
    }

    /* --- Subtle hero entrance --- */
    @keyframes fadeUp {
      from {
        opacity: 0;
        transform: translateY(14px);
      }
      to {
        opacity: 1;
        transform: translateY(0);
      }
    }

    .hero-fade-in {
      animation: fadeUp 0.65s ease-out 0.1s forwards;
      opacity: 0;
    }

    .hero-fade-in-delay {
      animation: fadeUp 0.65s ease-out 0.25s forwards;
      opacity: 0;
    }

    .hero-fade-in-delay-2 {
      animation: fadeUp 0.65s ease-out 0.4s forwards;
      opacity: 0;
    }

    /* --- Site entrance after preloader --- */
    @keyframes fadeInSite {
      from { opacity: 0; }
      to { opacity: 1; }
    }
    .fade-in-site {
      animation: fadeInSite 0.45s ease-out forwards;
    }

    @media (prefers-reduced-motion: reduce) {
      .scroll-fade-in,
      .hero-fade-in,
      .hero-fade-in-delay,
      .hero-fade-in-delay-2,
      .fade-in-site {
        opacity: 1;
        transform: none;
        animation: none;
        transition: none;
      }
    }
  `}</style>
);

export default GlobalStyles;
