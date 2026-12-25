"use client";

import { Fragment, useState } from "react";
import Link from "next/link";
import {
  Activity, ArrowLeft, Cable, ChevronDown, CircuitBoard, Fuel, MonitorCog, Network,
} from "lucide-react";

const services = [
  {
    title: "عیب‌یابی سیم‌کشی ماشین‌آلات راهسازی و کشاورزی",
    icon: Cable,
    image: "/images/services/wiring.jpg",
    href: "/services/machinery-systems",
  },
  {
    title: "تعمیرات تخصصی بردهای الکترونیکی",
    icon: CircuitBoard,
    image: "/images/services/pcb-repair.jpg",
    href: "/services/board-repair",
  },
  {
    title: "طراحی، ساخت و نصب سیستم‌های مانیتورینگ",
    icon: MonitorCog,
    image: "/images/services/monitoring.jpg",
    href: "/services/crane-industrial",
  },
  {
    title: "عیب‌یابی تخصصی برق موتورهای کامینز",
    icon: Activity,
    image: "/images/services/cummins-engine.jpg",
    href: "/services/cummins-engine",
  },
  {
    title: "عیب‌یابی سیستم سوخت‌رسانی کامان‌ریل موتورهای دیزل",
    icon: Fuel,
    image: "/images/services/common-rail.jpg",
    href: "/services/common-rail",
  },
  {
    title: "عیب‌یابی پروتکل CANBUS ماشین‌آلات",
    icon: Network,
    image: "/images/services/canbus.png",
    href: "/services/canbus",
  },
];

export default function TrustSection() {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <section dir="rtl" className="border-t border-line bg-page py-16 text-ink lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <h2 className="mb-8 text-2xl font-black sm:text-3xl lg:mb-10 lg:text-4xl">
          خدمات تخصصی <span className="text-accent-600">الفیکس</span>
        </h2>
        <div className="grid gap-3 lg:grid-cols-[5fr_7fr] lg:grid-rows-6 lg:gap-x-7">
          {services.map((service, index) => {
            const Icon = service.icon;
            const active = activeIndex === index;

            return (
              <Fragment key={service.href}>
                <button
                  type="button"
                  aria-expanded={active}
                  onClick={() => setActiveIndex(index)}
                  className={`flex cursor-pointer items-center gap-3 rounded-2xl border p-4 text-right transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-600 lg:col-start-1 ${active
                    ? "border-accent-700 bg-accent-700 text-white shadow-sm"
                    : "border-line-bold bg-raised hover:border-accent-400"
                  }`}
                >
                  <span className={`grid size-10 shrink-0 place-items-center rounded-xl ${active
                    ? "bg-white/15 text-white" : "bg-accent-50 text-accent-700"
                  }`}>
                    <Icon size={22} strokeWidth={1.8} />
                  </span>
                  <span className="flex-1 text-sm leading-6 font-bold xl:text-base">
                    {service.title}
                  </span>
                  <ChevronDown className={`size-4 shrink-0 lg:-rotate-90 ${active ? "rotate-180 lg:rotate-90" : ""}`} />
                </button>
                {active && (
                  <div className="relative aspect-video min-w-0 overflow-hidden rounded-2xl shadow-sm lg:col-start-2 lg:row-span-full lg:aspect-auto lg:rounded-3xl">
                    <div aria-hidden="true" className="absolute inset-0 grid place-items-center bg-linear-to-br from-accent-50 via-card to-accent-100">
                      <Icon className="size-16 text-accent-700/60 sm:size-24 lg:size-28" strokeWidth={1.1} />
                      <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: `url("${service.image}")` }} />
                      <div className="absolute inset-x-0 bottom-0 h-1/2 bg-linear-to-t from-black/50 to-transparent" />
                    </div>
                    <Link
                      href={service.href}
                      aria-label={`مشاهده جزئیات ${service.title}`}
                      className="absolute bottom-3 left-3 inline-flex min-h-11 items-center gap-2 rounded-full bg-white px-5 text-sm font-bold text-accent-700 shadow-lg transition-colors hover:bg-accent-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:bottom-6 sm:left-6 sm:min-h-12 sm:px-6"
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
