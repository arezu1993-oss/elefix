"use client";

import { Fragment, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Activity, ArrowLeft, Cable, ChevronDown, CircuitBoard, Fuel, MonitorCog, Network,
} from "lucide-react";

const services = [
  {
    title: "عیب‌یابی سیم‌کشی ماشین‌آلات راهسازی و کشاورزی",
    icon: Cable,
    image: { src: "/images/services/wiring.jpg", width: 6961, height: 5997 },
    href: "/services/machinery-systems",
  },
  {
    title: "تعمیرات تخصصی بردهای الکترونیکی",
    icon: CircuitBoard,
    image: { src: "/images/services/pcb-repair.jpg", width: 8278, height: 10448 },
    href: "/services/board-repair",
  },
  {
    title: "طراحی، ساخت و نصب سیستم‌های مانیتورینگ",
    icon: MonitorCog,
    image: { src: "/images/services/monitoring.jpg", width: 1880, height: 1789 },
    href: "/services/crane-industrial",
  },
  {
    title: "عیب‌یابی تخصصی برق موتورهای کامینز",
    icon: Activity,
    image: { src: "/images/services/cummins-engine.jpg", width: 3212, height: 1916 },
    href: "/services/cummins-engine",
  },
  {
    title: "عیب‌یابی سیستم سوخت‌رسانی کامان‌ریل موتورهای دیزل",
    icon: Fuel,
    image: { src: "/images/services/common-rail.jpg", width: 4609, height: 2606 },
    href: "/services/common-rail",
  },
  {
    title: "عیب‌یابی پروتکل CANBUS ماشین‌آلات",
    icon: Network,
    image: { src: "/images/services/canbus.png", width: 1948, height: 2770 },
    href: "/services/canbus",
  },
];

export default function TrustSection() {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <section dir="rtl" className="border-t border-line bg-page py-10 text-ink sm:py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <h2 className="mb-5 text-xl font-black sm:mb-8 sm:text-3xl lg:mb-10 lg:text-4xl">
          خدمات تخصصی <span className="text-accent-600">الفیکس</span>
        </h2>
        <div className="grid grid-cols-1 gap-2.5 sm:gap-3 lg:grid-cols-[5fr_7fr] lg:grid-rows-6 lg:gap-x-7">
          {services.map((service, index) => {
            const Icon = service.icon;
            const active = activeIndex === index;

            return (
              <Fragment key={service.href}>
                <button
                  type="button"
                  aria-expanded={active}
                  onClick={() => setActiveIndex(index)}
                  className={`flex min-w-0 cursor-pointer items-center gap-2.5 rounded-xl border p-3 text-right transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-600 sm:gap-3 sm:rounded-2xl sm:p-4 lg:col-start-1 ${active
                    ? "border-accent-700 bg-accent-700 text-white shadow-sm"
                    : "border-line-bold bg-raised hover:border-accent-400"
                  }`}
                >
                  <span className={`grid size-9 shrink-0 place-items-center rounded-xl sm:size-10 ${active
                    ? "bg-white/15 text-white" : "bg-accent-50 text-accent-700"
                  }`}>
                    <Icon size={22} strokeWidth={1.8} />
                  </span>
                  <span className="min-w-0 flex-1 text-sm leading-6 font-bold text-pretty xl:text-base">
                    {service.title}
                  </span>
                  <ChevronDown className={`size-4 shrink-0 lg:-rotate-90 ${active ? "rotate-180 lg:rotate-90" : ""}`} />
                </button>
                {active && (
                  <div className="relative isolate h-[320px] w-full min-w-0 overflow-hidden rounded-2xl bg-ink shadow-sm sm:h-[400px] lg:col-start-2 lg:row-span-full lg:h-[520px] lg:rounded-3xl">
                    <Image
                      {...service.image}
                      alt=""
                      aria-hidden="true"
                      className="absolute inset-0 h-full w-full scale-110 object-cover blur-2xl brightness-50"
                    />
                    <Image
                      {...service.image}
                      alt={service.title}
                      className="relative z-10 h-full w-full object-contain"
                    />
                    <Link
                      href={service.href}
                      aria-label={`مشاهده جزئیات ${service.title}`}
                      className="absolute bottom-3 left-3 z-20 inline-flex min-h-11 items-center gap-2 rounded-full bg-white px-4 text-sm font-bold text-accent-700 shadow-lg transition-colors hover:bg-accent-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-600 sm:bottom-6 sm:left-6 sm:min-h-12 sm:px-6"
                    >
                      مشاهده جزئیات
                      <ArrowLeft size={18} />
                    </Link>
                  </div>
                )}
              </Fragment>
            );
          })}
        </div>
      </div>
    </section>
  );
}
