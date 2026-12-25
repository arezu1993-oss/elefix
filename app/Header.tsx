"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { usePathname } from "next/navigation";

import { ChevronDown, Menu, Phone, X } from "lucide-react";

interface Child {
  label: string;
  desc?: string;
  href: string;
  icon: React.ReactNode;
}
interface NavItem {
  label: string;
  href: string;
  children?: Child[];
}

const PHONE = "۰۹۳۷۵۵۲۵۷۰۷";
const PHONE_TEL = "09375525707";
const LOGO_SRC = "/images/logo-elefix.svg";

const Icons = {
  machinery: (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <rect x="2" y="6" width="20" height="12" rx="2" />
      <circle cx="12" cy="12" r="3" />
      <path d="M6 12h.01M18 12h.01" />
    </svg>
  ),
  board: (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <rect x="4" y="4" width="16" height="16" rx="2" />
      <path d="M9 9h6v6H9zM9 1v3M15 1v3M9 20v3M15 20v3M20 9h3M20 14h3M1 9h3M1 14h3" />
    </svg>
  ),
  crane: (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M3 21h18M5 21V7l8-4 6 4v14M13 3v18M9 9h1M9 13h1M9 17h1" />
    </svg>
  ),
  engine: (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83" />
    </svg>
  ),
  fuel: (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M3 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18M15 10h4a2 2 0 0 1 2 2v7a3 3 0 0 1-6 0M3 14h12" />
    </svg>
  ),
  certificate: (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <circle cx="12" cy="8" r="6" />
      <path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11" />
    </svg>
  ),
  invention: (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M9 18h6M10 22h4M12 2a7 7 0 0 0-4 12.7V17h8v-2.3A7 7 0 0 0 12 2z" />
    </svg>
  ),
  resume: (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
      <polyline points="14 2 14 8 20 8" />
      <line x1="16" y1="13" x2="8" y2="13" />
      <line x1="16" y1="17" x2="8" y2="17" />
    </svg>
  ),
};

const NAV: NavItem[] = [
  { label: "خانه", href: "/" },
  {
    label: "خدمات تخصصی",
    href: "/services",
    children: [
      {
        label: "عیب‌یابی سیم‌کشی ماشین‌آلات راهسازی و کشاورزی",
        href: "/services/machinery-systems",
        icon: Icons.machinery,
      },
      {
        label: "تعمیرات تخصصی بردهای الکترونیکی",
        href: "/services/board-repair",
        icon: Icons.board,
      },
      {
        label: "طراحی، ساخت و نصب سیستم‌های مانیتورینگ",
        href: "/services/crane-industrial",
        icon: Icons.crane,
      },
      {
        label: "عیب‌یابی تخصصی برق موتورهای کامینز",
        href: "/services/cummins-engine",
        icon: Icons.engine,
      },
      {
        label: "عیب‌‌یابی سیستم‌ سوخت‌رسانی کامان‌ریل موتورهای دیزل",
        href: "/services/common-rail",
        icon: Icons.fuel,
      },
      {
        label: "عیب‌یابی پروتکل CANBUS ماشین‌آلات",
        href: "/services/canbus",
        icon: Icons.machinery,
      },
    ],
  },
  { label: "پروژه‌ها و نمونه‌کارها", href: "/portfolio" },
  {
    label: "درباره ما",
    href: "/about",
    children: [
      {
        label: "گواهی‌نامه‌ها  ",
        href: "/about/certificates",
        icon: Icons.certificate,
      },
      {
        label: "نوآوری‌ها",
        href: "/about/invention",
        icon: Icons.invention,
      },
      {
        label: "سوابق",
        href: "/about/resume",
        icon: Icons.resume,
      },
    ],
  },
];

function Brand({ light = false }: { light?: boolean }) {
  return (
    <span dir="ltr" className="flex items-center gap-2 text-xl font-black tracking-widest">
      <Image src={LOGO_SRC} alt="" width={32} height={38}
        className={light ? "brightness-0 invert" : ""} />
      LEFIX
    </span>
  );
}

function SubLinks({ item, close }: { item: NavItem; close: () => void }) {
  return item.children?.map((child) => (
    <Link key={child.label} href={child.href} onClick={close}
      className="flex items-center gap-3 rounded-md px-3 py-3 text-sm leading-6 text-body transition-colors hover:bg-accent-50 hover:text-accent-700">
      <span className="shrink-0 text-accent-500">{child.icon}</span>
      {child.label}
    </Link>
  ));
}

function MobileDrawer({ close }: { close: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [expanded, setExpanded] = useState<string | null>(null);

  useEffect(() => {
    const panel = dialog.current!;
    const desktop = window.matchMedia("(min-width: 1024px)");
    const overflow = document.body.style.overflow;
    panel.showModal();
    document.body.style.overflow = "hidden";
    desktop.addEventListener("change", close);
    return () => {
      desktop.removeEventListener("change", close);
      document.body.style.overflow = overflow;
      panel.close();
    };
  }, [close]);

  return (
    <motion.dialog
      ref={dialog}
      aria-label="منوی اصلی"
      dir="rtl"
      data-lenis-prevent
      onCancel={(event) => { event.preventDefault(); close(); }}
      onClick={(event) => { if (event.target === event.currentTarget) close(); }}
      initial={{ x: "100%" }}
      animate={{ x: 0 }}
      exit={{ x: "100%" }}
      transition={{ duration: 0.28, ease: "easeOut" }}
      className="fixed inset-y-0 right-0 left-auto m-0 h-dvh max-h-none w-[90vw] max-w-sm bg-white text-ink shadow-xl backdrop:bg-black/45"
    >
      <div className="flex h-full flex-col px-5">
        <div className="flex shrink-0 items-center justify-between border-b border-line py-4">
          <Link href="/" onClick={close}><Brand /></Link>
          <button aria-label="بستن منو" onClick={close} className="p-3"><X size={21} /></button>
        </div>
        <nav className="grow divide-y divide-line overflow-y-auto overscroll-contain">
          {NAV.map((item) => {
            const active = expanded === item.href;
            return (
              <div key={item.href}>
                {item.children ? (
                  <button aria-expanded={active}
                    onClick={() => setExpanded(active ? null : item.href)}
                    className="flex w-full items-center justify-between py-4 font-medium">
                    {item.label}
                    <ChevronDown size={18} className={active ? "rotate-180 text-accent-500" : ""} />
                  </button>
                ) : (
                  <Link href={item.href} onClick={close} className="block py-4 font-medium">{item.label}</Link>
                )}
                <AnimatePresence>
                  {active && (
                    <motion.div initial={{ height: 0 }} animate={{ height: "auto" }}
                      exit={{ height: 0 }} className="overflow-hidden">
                      <SubLinks item={item} close={close} />
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </nav>
        <div className="grid shrink-0 gap-3 border-t border-line py-5 text-center text-sm font-bold">
          <a href={`tel:${PHONE_TEL}`} dir="ltr" className="flex items-center justify-center gap-2 py-2">
            <Phone size={16} />{PHONE}
          </a>
          <Link href="/contact" onClick={close} className="rounded-full bg-accent-600 py-3 text-white">
            ثبت درخواست مشاوره و پذیرش
          </Link>
        </div>
      </div>
    </motion.dialog>
  );
}

export default function Header({ overlay = true }: { overlay?: boolean }) {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [drawer, setDrawer] = useState(false);
  const [menu, setMenu] = useState<string | null>(null);
  const closeDrawer = useCallback(() => setDrawer(false), []);
  const overHero = overlay && pathname === "/";
  const light = overHero && !scrolled && !menu;

  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 12);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  return (
    <>
      {!overHero && <div aria-hidden className="h-16 lg:h-20" />}
      <header dir="rtl"
        onMouseLeave={() => setMenu(null)}
        onBlur={(event) => {
          if (!event.currentTarget.contains(event.relatedTarget)) setMenu(null);
        }}
        onKeyDown={(event) => { if (event.key === "Escape") setMenu(null); }}
        className={`fixed inset-x-0 top-0 z-50 transition-[background-color,color,box-shadow,backdrop-filter] duration-300 ${light
          ? "bg-transparent text-white"
          : "bg-white/95 text-ink shadow-sm backdrop-blur-xl"}`}>
        <div className="mx-auto flex h-16 max-w-[1600px] items-center justify-between px-[5%] lg:h-20">
          <Link href="/"><Brand light={light} /></Link>
          <nav aria-label="منوی اصلی" className="hidden h-full items-center gap-7 text-sm font-medium lg:flex xl:gap-10 xl:text-base">
            {NAV.map((item) => {
              const open = menu === item.href;
              const current = pathname === item.href || pathname.startsWith(item.href + "/");
              const style = "flex h-full items-center gap-1 border-b-2 pt-0.5 transition-colors hover:border-accent-400 " +
                (open || current ? "border-accent-400" : "border-transparent");
              return (
                <div key={item.href} className="relative h-full"
                  onPointerEnter={(event) => {
                    if (event.pointerType === "mouse") setMenu(item.children ? item.href : null);
                  }}
                  onMouseLeave={() => setMenu(null)}>
                  {item.children ? (
                    <button aria-expanded={open} className={style}
                      onClick={() => setMenu(open ? null : item.href)}>
                      {item.label}
                      <ChevronDown size={15} className={open ? "rotate-180" : ""} />
                    </button>
                  ) : (
                    <Link href={item.href} className={style}>{item.label}</Link>
                  )}
                  <AnimatePresence>
                    {open && (
                      <motion.div initial={{ opacity: 0, y: -6 }} animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0 }} transition={{ duration: 0.18 }}
                        className="absolute top-full right-0 w-max min-w-56 max-w-md rounded-b-lg bg-white p-3 shadow-lg">
                        <SubLinks item={item} close={() => setMenu(null)} />
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </nav>
          <div className="flex items-center gap-4 text-sm font-medium xl:gap-6">
            <a href={`tel:${PHONE_TEL}`} dir="ltr" aria-label={PHONE} className="flex items-center gap-2">
              <Phone size={17} /><span className="hidden lg:inline">{PHONE}</span>
            </a>
            <Link href="/contact" className={`hidden rounded-full border px-5 py-2.5 transition-colors sm:block ${light
              ? "border-white/60 hover:bg-white hover:text-ink"
              : "border-accent-500 text-accent-600 hover:bg-accent-50"}`}>
              ارتباط مستقیم
            </Link>
            <button aria-label="باز کردن منو" aria-expanded={drawer}
              onClick={() => setDrawer(true)} className="grid size-11 place-items-center lg:hidden">
              <Menu />
            </button>
          </div>
        </div>
      </header>
      <AnimatePresence>{drawer && <MobileDrawer close={closeDrawer} />}</AnimatePresence>
    </>
  );
}
