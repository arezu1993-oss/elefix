"use client";

import { useState, useEffect, useCallback } from "react";
import Image from "next/image";
import { useReducedMotion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";

interface Slide {
  id: number;
  image: string;
  alt: string;
}

const SLIDES: Slide[] = [
  {
    id: 1,
    image: "/images/hero-lab.jpg",
    alt: "لابراتوار مهندسی معکوس الکترونیک ماشین آلات سنگین",
  },
  {
    id: 2,
    image: "/images/featured.jpg",
    alt: "خدمات تخصصی الکترونیک صنعتی ماشین آلات راهسازی و کشاورزی",
  },
];

const AUTOPLAY_DELAY = 7000;

export default function HeroSlider() {
  const [page, setPage] = useState(0);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const reduced = useReducedMotion();

  const paginate = useCallback((step: number) => {
    setPage((index) => (index + step + SLIDES.length) % SLIDES.length);
  }, []);

  useEffect(() => {
    if (hovered || focused || reduced) return;
    const timer = window.setTimeout(() => paginate(1), AUTOPLAY_DELAY);
    return () => window.clearTimeout(timer);
  }, [hovered, focused, reduced, page, paginate]);

  return (
    <section
      dir="rtl"
      aria-label="خدمات الِفیکس"
      className="relative isolate flex min-h-svh w-full items-center overflow-hidden bg-ink-900 text-white"
      onPointerEnter={(event) => setHovered(event.pointerType === "mouse")}
      onPointerLeave={() => setHovered(false)}
      onFocus={(event) => setFocused(event.target.matches(":focus-visible"))}
      onBlur={() => setFocused(false)}
    >
      {SLIDES.map((slide, index) => (
        <div
          key={slide.id}
          aria-hidden={page !== index}
          className={`absolute inset-0 -z-20 transition-opacity duration-700 ease-in-out motion-reduce:transition-none ${page === index ? "opacity-100" : "opacity-0"}`}
        >
          <Image src={slide.image} alt={slide.alt} fill sizes="100vw"
            fetchPriority={index === 0 ? "high" : "low"}
            loading="eager" className="object-cover" />
        </div>
      ))}
      <div className="absolute inset-0 -z-10 bg-linear-to-l from-ink-900/85 via-ink-900/55 to-ink-900/15" />
      <div className="absolute inset-0 -z-10 bg-linear-to-b from-black/70 via-transparent via-30% to-black/50" />

      <div className="mx-auto w-full max-w-[1600px] px-[7%] py-32 lg:px-[10%]">
        <div className="max-w-3xl">
          <h1 className="text-[clamp(2.1rem,5vw,4.75rem)] leading-[1.35] font-black text-white">
            توقف ماشین آلات، توقف پروژه است.
          </h1>
          <p className="mt-4 max-w-lg text-sm leading-8 text-white/90 sm:text-lg sm:leading-9">
            تعمیرات تخصصی برق و بردهای الکترونیکی ماشین آلات راهسازی و کشاورزی
          </p>
        </div>
      </div>

      <div className="absolute inset-x-0 bottom-7 flex items-center justify-center gap-3 sm:bottom-10">
        <button type="button" aria-label="اسلاید قبلی" onClick={() => paginate(-1)}
          className="grid size-11 place-items-center rounded-full hover:bg-white/15 lg:absolute lg:right-[3%] lg:bottom-[calc(50svh-62px)]">
          <ChevronRight size={36} strokeWidth={1.3} />
        </button>
        {SLIDES.map((slide, index) => (
          <button type="button" key={slide.id} onClick={() => setPage(index)}
            aria-label={`اسلاید ${index + 1}`} aria-current={page === index}
            className="group flex h-11 w-12 items-center">
            <span className={`h-0.5 w-full transition-colors duration-700 ${page === index ? "bg-white" : "bg-white/40 group-hover:bg-white/75"}`} />
          </button>
        ))}
        <button type="button" aria-label="اسلاید بعدی" onClick={() => paginate(1)}
          className="grid size-11 place-items-center rounded-full hover:bg-white/15 lg:absolute lg:left-[3%] lg:bottom-[calc(50svh-62px)]">
          <ChevronLeft size={36} strokeWidth={1.3} />
        </button>
      </div>
    </section>
  );
}
