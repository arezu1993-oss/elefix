"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";

const standards = [
  { title: "۹ سال تجربه", image: "/images/standards/standard-1.png" },
  {
    title: "احیای بردهای کمیاب ماشین آلات",
    image: "/images/standards/standard-4.jpg",
  },
  {
    title: "تحصیلات آکادمیک",
    image: "/images/standards/standard-2.png",
  },
  { title: "تست تعمیرات زیر بار", image: "/images/standards/standard-3.jpg" },
];

const controlStyle =
  "grid size-10 cursor-pointer place-items-center rounded-full bg-white text-ink shadow-md ring-1 ring-black/5 transition-colors hover:text-accent-600 focus-visible:outline-2 focus-visible:outline-accent-600 disabled:cursor-default disabled:text-neutral-300 sm:size-12";

export default function ProductsSection() {
  const track = useRef<HTMLUListElement>(null);
  const drag = useRef<{ x: number; left: number } | null>(null);
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(false);

  function move(direction: number) {
    const list = track.current;
    if (!list) return;

    const right = list.getBoundingClientRect().right;
    const max = list.scrollWidth - list.clientWidth;
    const current = -list.scrollLeft;
    const stops = Array.from(list.children, (card) =>
      Math.min(max, current + right - card.getBoundingClientRect().right)
    );
    const target = direction > 0
      ? stops.find((stop) => stop > current + 1)
      : stops.reverse().find((stop) => stop < current - 1);

    if (target !== undefined) {
      list.scrollTo({
        left: -target,
        behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth",
      });
    }
  }

  return (
    <section dir="rtl" aria-labelledby="standards-title" className="bg-page py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-7 flex items-center justify-between gap-3 lg:mb-10">
          <h2 id="standards-title" className="text-xl font-black text-ink sm:text-3xl lg:text-4xl">
            استانداردهای الفیکس
          </h2>
          <div className="flex shrink-0 gap-2 sm:gap-3">
            <button type="button" aria-label="کارت قبلی" disabled={atStart} onClick={() => move(-1)} className={controlStyle}>
              <ChevronRight />
            </button>
            <button type="button" aria-label="کارت بعدی" disabled={atEnd} onClick={() => move(1)} className={controlStyle}>
              <ChevronLeft />
            </button>
          </div>
        </div>

        <ul
          ref={track}
          tabIndex={0}
          aria-labelledby="standards-title"
          className="flex cursor-grab snap-x snap-mandatory gap-4 overflow-x-auto overscroll-x-contain select-none [scrollbar-width:none] active:cursor-grabbing lg:gap-6 [&::-webkit-scrollbar]:hidden"
          onScroll={({ currentTarget: list }) => {
            setAtStart(-list.scrollLeft <= 1);
            setAtEnd(-list.scrollLeft >= list.scrollWidth - list.clientWidth - 1);
          }}
          onPointerDown={(event) => {
            if (event.pointerType !== "mouse" || event.button !== 0) return;
            const list = event.currentTarget;
            list.setPointerCapture(event.pointerId);
            list.style.scrollSnapType = "none";
            drag.current = { x: event.clientX, left: list.scrollLeft };
          }}
          onPointerMove={(event) => {
            if (!drag.current || event.pointerType !== "mouse") return;
            event.currentTarget.scrollLeft = drag.current.left + drag.current.x - event.clientX;
          }}
          onLostPointerCapture={(event) => {
            drag.current = null;
            event.currentTarget.style.removeProperty("scroll-snap-type");
          }}
        >
          {standards.map(({ title, image }, index) => (
            <li
              key={image}
              className="relative aspect-[4/5] w-[84%] shrink-0 snap-start overflow-hidden rounded-2xl bg-ink-500 sm:w-[56%] lg:w-[39%] xl:w-[35%]"
            >
              <Image
                src={image}
                alt=""
                fill
                unoptimized
                draggable={false}
                className="pointer-events-none object-cover"
                onError={({ currentTarget }) => {
                  if (!currentTarget.src.endsWith(image)) return;
                  currentTarget.src = index % 2 ? "/images/hero-lab.jpg" : "/images/featured.jpg";
                }}
              />
              <div className="absolute inset-0 bg-linear-to-b from-black/75 via-black/15 via-55% to-transparent" />
              <h3 className="relative p-6 text-xl leading-relaxed font-bold text-white sm:p-8 sm:text-2xl">
                {title}
              </h3>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
