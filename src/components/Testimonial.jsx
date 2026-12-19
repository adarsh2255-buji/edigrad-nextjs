"use client";
import React, { useEffect, useRef } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Autoplay, A11y } from "swiper/modules";
import "swiper/css";

import TestimonialCard from "./TestimonialCard";
import AnimateOnScroll from "../customHooks/AnimateOnScroll";

const SLIDE_SPEED = 7500;
const TOUCH_RESUME_DELAY = 2500;

const testimonials = [
  {
    quote:
      "Learning at Edigrad has been an incredible experience. The personalized teaching approach, interactive sessions, and expert guidance have strengthened my understanding and boosted my academic confidence.",
    author: "Sahal",
    role: "10th Student",
  },
  {
    quote:
      "Edigrad has transformed the way I learn. The supportive tutors, engaging classes, and individual attention have helped me overcome challenges, improve my performance, and achieve my academic goals.",
    author: "Sandra Anna Jacob",
    role: "Plus two Student",
  },
  {
    quote:
      "An excellent choice for students who want to improve their academic performance and achieve their goals. They offering exceptional teaching and support and provides individualized attention for each student by ensuring they receive the best possible guidance.",
    author: "Naveen S.",
    role: "Plus Two Student",
  },
  {
    quote:
      "Great tuition 👍 The teachers are very friendly and teach well , my daughter enjoys tuition classes and her grades have improved a lot. The one to one tuition really helps kids concentrate and be more personal in asking doubts and understanding. Love the flexibility with being able to change time of classes and even change of teachers if they aren't suitable for your child ❤️. So satisfied with their service.",
    author: "Shreya S",
    role: "B.Com Student",
  },
  {
    quote:
      "Your classes are very interactive and helpful. All my doubts are cleared, and my marks have improved a lot. I really understand and enjoy your teaching method. Thank you!",
    author: "Anay",
    role: "Plus One Student",
  },
];

// Duplicate items so Swiper's infinite loop stays seamless on desktop (3 slides visible)
const sliderTestimonials = [...testimonials, ...testimonials];

const Testimonial = () => {
  const swiperRef = useRef(null);
  const isPausedRef = useRef(false);
  const resumeTimerRef = useRef(null);

  const clearResumeTimer = () => {
    if (resumeTimerRef.current) {
      clearTimeout(resumeTimerRef.current);
      resumeTimerRef.current = null;
    }
  };

  const getCurrentX = (swiper) => {
    const matrix = window.getComputedStyle(swiper.wrapperEl).transform;
    if (matrix && matrix !== "none") {
      return new DOMMatrix(matrix).m41;
    }
    return swiper.translate;
  };

  const handleResumeTransitionEnd = () => {
    const swiper = swiperRef.current;
    if (!swiper || swiper.destroyed || isPausedRef.current) return;
    swiper.autoplay?.start();
  };

  const freezeSlider = () => {
    const swiper = swiperRef.current;
    if (!swiper || swiper.destroyed || !swiper.wrapperEl) return;

    clearResumeTimer();
    isPausedRef.current = true;
    swiper.autoplay?.stop();
    swiper.off("transitionEnd", handleResumeTransitionEnd);

    const currentX = getCurrentX(swiper);
    swiper.setTransition(0);
    swiper.setTranslate(currentX);
    swiper.animating = false;
  };

  const resumeSlider = () => {
    const swiper = swiperRef.current;
    if (!swiper || swiper.destroyed || !swiper.wrapperEl) return;

    clearResumeTimer();
    isPausedRef.current = false;

    const currentX = getCurrentX(swiper);
    const currentPos = -currentX;
    const targetIndex = swiper.slidesGrid.findIndex(
      (pos) => pos > currentPos + 2
    );

    if (targetIndex === -1) {
      swiper.autoplay?.start();
      return;
    }

    const targetPos = swiper.slidesGrid[targetIndex];
    const prevPos = targetIndex > 0 ? swiper.slidesGrid[targetIndex - 1] : 0;
    const step = Math.abs(targetPos - prevPos) || swiper.width;
    const distanceLeft = Math.abs(targetPos - currentPos);
    const remainingDuration = Math.max(
      120,
      Math.round((distanceLeft / step) * SLIDE_SPEED)
    );

    swiper.off("transitionEnd", handleResumeTransitionEnd);
    swiper.once("transitionEnd", handleResumeTransitionEnd);
    swiper.slideTo(targetIndex, remainingDuration, true);
  };

  const scheduleTouchResume = () => {
    clearResumeTimer();
    resumeTimerRef.current = setTimeout(() => {
      resumeSlider();
    }, TOUCH_RESUME_DELAY);
  };

  const handleManualSlide = (direction) => {
    const swiper = swiperRef.current;
    if (!swiper || swiper.destroyed) return;

    clearResumeTimer();
    swiper.autoplay?.stop();
    swiper.off("transitionEnd", handleResumeTransitionEnd);

    if (!isPausedRef.current) {
      swiper.once("transitionEnd", handleResumeTransitionEnd);
    }

    if (direction === "prev") {
      swiper.slidePrev(500);
    } else {
      swiper.slideNext(500);
    }
  };

  useEffect(() => {
    return () => {
      clearResumeTimer();
    };
  }, []);

  return (
    <section
      id="testimonials"
      className="bg-white py-20 sm:py-24 border-b border-stone-200 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
        <AnimateOnScroll>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.14em] uppercase text-red-700 mb-3">
                <span className="w-5 h-[2px] bg-red-600 inline-block" />
                Student Voices
              </div>
              <h2
                className="text-3xl sm:text-4xl font-semibold text-neutral-900 tracking-tight"
                style={{ fontFamily: "var(--font-serif-display)" }}
              >
                What Our Students Say
              </h2>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => handleManualSlide("prev")}
                aria-label="Previous testimonial"
                className="w-10 h-10 rounded-full border border-stone-300 bg-white text-neutral-700 flex items-center justify-center hover:border-red-600 hover:text-red-700 transition-colors cursor-pointer"
              >
                <ChevronLeft size={19} />
              </button>
              <button
                type="button"
                onClick={() => handleManualSlide("next")}
                aria-label="Next testimonial"
                className="w-10 h-10 rounded-full border border-stone-300 bg-white text-neutral-700 flex items-center justify-center hover:border-red-600 hover:text-red-700 transition-colors cursor-pointer"
              >
                <ChevronRight size={19} />
              </button>
            </div>
          </div>
        </AnimateOnScroll>

        <div
          onPointerEnter={(e) => {
            if (e.pointerType === "mouse") freezeSlider();
          }}
          onPointerLeave={(e) => {
            if (e.pointerType === "mouse") resumeSlider();
          }}
          onTouchStart={freezeSlider}
          onTouchEnd={scheduleTouchResume}
          onTouchCancel={scheduleTouchResume}
        >
          <Swiper
            className="testimonial-swiper"
            modules={[Navigation, Autoplay, A11y]}
            onSwiper={(swiper) => {
              swiperRef.current = swiper;
            }}
            spaceBetween={24}
            slidesPerView={1}
            loop={true}
            speed={SLIDE_SPEED}
            allowTouchMove={true}
            grabCursor={true}
            autoplay={{
              delay: 0,
              disableOnInteraction: false,
              pauseOnMouseEnter: false,
              reverseDirection: false,
            }}
            breakpoints={{
              0: { slidesPerView: 1, spaceBetween: 16 },
              640: { slidesPerView: 1.2, spaceBetween: 20 },
              768: { slidesPerView: 2, spaceBetween: 24 },
              1024: { slidesPerView: 3, spaceBetween: 28 },
            }}
          >
            {sliderTestimonials.map((item, index) => (
              <SwiperSlide key={`${item.author}-${index}`}>
                <TestimonialCard
                  quote={item.quote}
                  author={item.author}
                  role={item.role}
                />
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>
    </section>
  );
};

export default Testimonial;
