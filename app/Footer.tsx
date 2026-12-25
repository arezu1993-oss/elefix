"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import type { FormEvent } from "react";
import {
  CheckCircle2,
  ChevronLeft,
  Mail,
  MapPin,
  PhoneCall,
  Send,
  ExternalLink,
  ShieldCheck,
} from "lucide-react";

const toPersianDigits = (text: string | number): string => {
  const farsiDigits = ["۰", "۱", "۲", "۳", "۴", "۵", "۶", "۷", "۸", "۹"];
  return text.toString().replace(/\d/g, (x) => farsiDigits[parseInt(x, 10)]);
};

const SERVICE_LINKS = [
  {
    title: "عیب‌یابی سیم‌کشی ماشین‌آلات راهسازی و کشاورزی",
    href: "/services/board-repair",
  },
  {
    title: "تعمیرات تخصصی بردهای الکترونیکی",
    href: "/services/machinery-systems",
  },
  {
    title: "طراحی، ساخت و نصب سیستم‌های مانیتورینگ",
    href: "/services/cummins-engine",
  },
  {
    title: "عیب‌یابی تخصصی برق موتورهای کامینز",
    href: "/services/common-rail",
  },
  {
    title: "عیب‌‌یابی سیستم‌ سوخت‌رسانی کامان‌ریل موتورهای دیزل",
    href: "/services/crane-industrial",
  },
  {
    title: "عیب‌یابی پروتکل CANBUS ماشین‌آلات",
    href: "/services/canbus",
  },
];

const COMPANY_LINKS = [
  { title: "پروژه‌ها و نمونه‌کارها", href: "/portfolio" },
  { title: "سوابق", href: "/about/resume" },
  { title: "نوآوری‌ها", href: "/about/invention" },
  { title: "گواهینامه‌ها ", href: "/about/certificates" },
  { title: "تماس و نشانی کارگاه", href: "/contact" },
];

const TELEGRAM_URL = "https://t.me/+989375525707";

function TelegramIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm5.562 8.248-1.97 9.28c-.145.658-.537.818-1.084.508l-3-2.21-1.447 1.394c-.16.16-.295.295-.605.295l.213-3.053 5.56-5.023c.242-.213-.054-.333-.373-.12l-6.871 4.326-2.962-.924c-.643-.204-.657-.643.136-.953l11.57-4.461c.537-.194 1.006.131.833.941z" />
    </svg>
  );
}

function LinkedInIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 1 1 2.063-2.065 2.064 2.064 0 0 1-2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  );
}

export default function Footer() {
  const currentYear = new Date().getFullYear();
  const [phone, setPhone] = useState("");
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");
  const [message, setMessage] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const trimmed = phone.trim();

    if (trimmed.length < 8) {
      setStatus("error");
      setMessage("لطفاً شماره همراه معتبر وارد کنید.");
      return;
    }

    const text = [
      "سلام و وقت بخیر،",
      "",
      "درخواست ارتباط فوری از وب‌سایت الفیکس:",
      `شماره تماس کارفرما: ${trimmed}`,
      "موضوع: استعلام عیب‌یابی / درخواست تعمیرات تخصصی",
    ].join("\n");

    window.open(`${TELEGRAM_URL}?text=${encodeURIComponent(text)}`, "_blank");

    setStatus("success");
    setMessage("ارتباط با تلگرام باز شد. پیام آماده ارسال است.");
    setPhone("");
  }

  return (
    <footer
      dir="rtl"
      className="relative overflow-hidden bg-[var(--color-ink-900)] text-[var(--color-on-dark-body)] border-t border-[var(--color-ink-800)]/80"
    >
      {/* هدر بالا خط مهندسی سبز رنگ */}
      <div
        aria-hidden="true"
        className="h-1 w-full bg-gradient-to-r from-[var(--color-accent-500)]/10 via-[var(--color-accent-500)] to-[var(--color-accent-500)]/10"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 pt-10 pb-6 sm:px-6 lg:px-8">
        {/* گرید اصلی */}
        <div className="grid grid-cols-1 gap-8 pb-8 border-b border-[var(--color-ink-800)]/80 md:grid-cols-2 lg:grid-cols-12 lg:gap-8">
          {/* ستون ۱: هویت برند */}
          <div className="lg:col-span-4 space-y-4">
            <div className="flex items-center gap-3">
              <div className="relative h-12 w-12 shrink-0 rounded-xl bg-[var(--color-ink-800)] border border-[var(--color-ink-700)] p-2 shadow-inner">
                <Image
                  src="/images/logo-elefix.svg"
                  alt="لوگوی الکترونیک صنعتی الفیکس"
                  width={40}
                  height={40}
                  className="h-full w-full object-contain"
                />
              </div>
              <div>
                <span className="text-xl font-black tracking-tight text-[var(--color-on-dark)] block">
                  الفیکس
                </span>
                <span className="text-[10px] font-bold tracking-widest text-[var(--color-accent-400)] uppercase">
                  ELEFIX INDUSTRIAL ELECTRONICS
                </span>
              </div>
            </div>

            <p className="text-xs leading-relaxed text-[var(--color-on-dark-muted)] font-light">
              تعمیرات سیستم‌های الکترونیکی
            </p>

            <div className="space-y-2 text-xs text-[var(--color-on-dark-body)]">
              <div className="flex items-center gap-2.5">
                <MapPin className="w-4 h-4 text-[var(--color-accent-400)] shrink-0" />
                <span>تهران، پرند — خدمات از سراسر کشور</span>
              </div>
              <div className="flex items-center gap-2.5">
                <PhoneCall className="w-4 h-4 text-[var(--color-accent-400)] shrink-0" />
                <a
                  href="tel:09375525707"
                  dir="ltr"
                  className="font-mono text-[var(--color-on-dark-body)] hover:text-[var(--color-accent-400)] transition-colors"
                >
                  {toPersianDigits("0937 552 5707")}
                </a>
              </div>
            </div>

            {/* شبکه‌های اجتماعی */}
            <div className="flex items-center gap-2.5 pt-1">
              <a
                href={TELEGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="کانال و پشتیبانی تلگرام"
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--color-ink-700)] bg-[var(--color-ink-800)] text-[var(--color-on-dark-muted)] transition hover:border-[var(--color-accent-500)]/60 hover:bg-[var(--color-accent-500)]/10 hover:text-[var(--color-accent-400)]"
              >
                <TelegramIcon />
              </a>
              <a
                href="https://linkedin.com/in/mohammad-shademani"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="پروفایل لینکدین مدیریت فنی"
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--color-ink-700)] bg-[var(--color-ink-800)] text-[var(--color-on-dark-muted)] transition hover:border-[var(--color-accent-500)]/60 hover:bg-[var(--color-accent-500)]/10 hover:text-[var(--color-accent-400)]"
              >
                <LinkedInIcon />
              </a>
              <a
                href="mailto:shademanimohammad@gmail.com"
                aria-label="مکاتبه ایمیلی"
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--color-ink-700)] bg-[var(--color-ink-800)] text-[var(--color-on-dark-muted)] transition hover:border-[var(--color-accent-500)]/60 hover:bg-[var(--color-accent-500)]/10 hover:text-[var(--color-accent-400)]"
              >
                <Mail className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* ستون ۲: خدمات تخصصی */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-[var(--color-accent-400)] mb-3 pb-1.5 border-b border-[var(--color-ink-800)]/80">
              خدمات
            </h3>
            <ul className="space-y-2">
              {SERVICE_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="group inline-flex items-center gap-1.5 text-xs sm:text-sm text-[var(--color-on-dark-muted)] hover:text-[var(--color-accent-300)] transition-colors"
                  >
                    <ChevronLeft className="w-3.5 h-3.5 text-[var(--color-ink-600)] transition-transform group-hover:-translate-x-1 group-hover:text-[var(--color-accent-400)]" />
                    <span>{link.title}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* ستون ۳: درباره و گواهی‌ها */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-bold uppercase tracking-wider text-[var(--color-accent-400)] mb-3 pb-1.5 border-b border-[var(--color-ink-800)]/80">
              درباره ما
            </h3>
            <ul className="space-y-2">
              {COMPANY_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="group inline-flex items-center gap-1.5 text-xs sm:text-sm text-[var(--color-on-dark-muted)] hover:text-[var(--color-accent-300)] transition-colors"
                  >
                    <ChevronLeft className="w-3.5 h-3.5 text-[var(--color-ink-600)] transition-transform group-hover:-translate-x-1 group-hover:text-[var(--color-accent-400)]" />
                    <span>{link.title}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* ستون ۴: استعلام تلگرامی */}
          <div className="lg:col-span-3">
            <div className="rounded-2xl border border-[var(--color-ink-700)] bg-[var(--color-ink-800)]/90 p-4 shadow-lg relative">
              <div className="flex items-center gap-2.5 text-[var(--color-accent-400)] mb-2">
                <Send className="w-4 h-4 -rotate-45" />
                <span className="text-xs font-bold uppercase tracking-wide">
                  استعلام فنی
                </span>
              </div>

              <p className="text-xs text-[var(--color-on-dark-muted)] leading-relaxed mb-3">
                شماره خود را ثبت کنید تا به واحد فنی متصل شوید.
              </p>

              <form onSubmit={handleSubmit} className="space-y-2">
                <div className="relative">
                  <input
                    type="tel"
                    inputMode="tel"
                    dir="ltr"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="۰۹۱۲ ۰۰۰ ۰۰۰۰"
                    className="w-full rounded-xl border border-[var(--color-ink-700)] bg-[var(--color-ink-900)] px-3.5 py-2.5 text-left text-xs text-[var(--color-on-dark)] placeholder-[var(--color-ink-600)] outline-none transition focus:border-[var(--color-accent-500)] focus:ring-1 focus:ring-[var(--color-accent-500)]"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full flex items-center justify-center gap-2 rounded-xl bg-[var(--color-accent-600)] hover:bg-[var(--color-accent-500)] py-2.5 px-4 text-xs font-bold text-white shadow-md shadow-[var(--color-accent-900)]/40 transition-colors active:scale-[0.98]"
                >
                  <Send className="w-3.5 h-3.5 -rotate-45" />
                  ارسال در تلگرام
                </button>

                {message && (
                  <div
                    className={`mt-2 flex items-start gap-1.5 rounded-lg border p-2 text-[11px] leading-5 ${
                      status === "success"
                        ? "border-[var(--color-accent-500)]/30 bg-[var(--color-accent-500)]/10 text-[var(--color-accent-300)]"
                        : "border-red-500/30 bg-red-500/10 text-red-300"
                    }`}
                  >
                    {status === "success" && (
                      <CheckCircle2 className="w-3.5 h-3.5 shrink-0 mt-0.5" />
                    )}
                    <span>{message}</span>
                  </div>
                )}
              </form>
            </div>
          </div>
        </div>

        {/* نوار کپی‌رایت زیرین */}
        <div className="pt-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-[11px] sm:text-xs text-[var(--color-on-dark-muted)]">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-[var(--color-accent-500)]/70" />
            <p>
              © {toPersianDigits(currentYear)}{" "}
              <span className="text-[var(--color-on-dark-body)] font-medium">
                الفیکس (ELEFIX)
              </span>{" "}
              — کلیه حقوق محفوظ است.
            </p>
          </div>
          <p>
            توسعه و طراحی فنی:{" "}
            <a
              href="https://www.linkedin.com/in/arezoo-nemati"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[var(--color-on-dark-muted)] hover:text-[var(--color-accent-400)] transition-colors font-medium inline-flex items-center gap-1"
            >
              آرزو نعمتی
              <ExternalLink className="w-3 h-3" />
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
