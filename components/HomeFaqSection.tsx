"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, HelpCircle, Send } from "lucide-react";

const toPersianDigits = (num: number): string => {
  const farsiDigits = ["۰", "۱", "۲", "۳", "۴", "۵", "۶", "۷", "۸", "۹"];
  return num.toString().replace(/\d/g, (x) => farsiDigits[parseInt(x, 10)]);
};

const faqs = [
  {
    q: "الفیکس چه بخش‌هایی از ماشین آلات را پشتیبانی می‌کند؟",
    a: "تمرکز الفیکس بر عیب‌یابی و تعمیر برق و برد الکترونیکی ماشین‌ آلات، همچنین سیستم‌های سوخت‌رسانی کامان‌ریل، موتورهای دیزلی و سیستم‌های مانتیتورینگ راهسازی و کشاورزی است.",
  },
  {
    q: "آیا خدمات در محل پروژه هم ارائه می‌دهید؟",
    a: "بله، باتوجه به توقف دستگاه در محل پروژه، امکان بازدید  و در صورت امکان، تعمیر در محل وجود دارد.",
  },
  {
    q: "آیا بردهای الکترونیکی خاص هم تعمیر می‌شوند؟",
    a: "بله؛ یکی از مزیت‌های الفیکس، انجام تعمیرات بردهای الکترونیکی خاص و کمیاب می‌باشد.",
  },
  {
    q: "زمان اعلام نتیجه و هزینه عیب‌یابی چقدر است؟",
    a: "مدت زمان اعلام نتیجه، بستگی به نوع برد و خرابی، حداکثر طی ۳ روز کاری انجام می‌گیرد.",
  },
  {
    q: "برای استعلام اولیه و یا هماهنگی جهت انجام تعمیرات به چه اطلاعاتی نیاز است؟",
    a: "کافی است شرح خرابی، مدل دستگاه، خطا سیستم، پلاک دستگاه و عکس  و فیلم از برد الکترونیکی و عملکرد دستگاه برای کارشناسان  ارسال گردد.",
  },
];

export default function HomeFaqSection() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section
      dir="rtl"
      className="relative overflow-hidden py-14 sm:py-20 px-4 sm:px-6 lg:px-8 bg-[var(--color-ink-900)] border-t border-b border-[var(--color-ink-800)]/80 text-[var(--color-on-dark)]"
    >
      {/* نور ملایم پس‌زمینه */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute top-1/2 -right-20 -translate-y-1/2 h-80 w-80 rounded-full bg-[var(--color-accent-500)]/10 blur-3xl" />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl">
        <div className="grid gap-8 lg:grid-cols-12 lg:gap-12 items-start">
          {/* پنل سمت راست */}
          <div className="lg:col-span-5 lg:sticky lg:top-28">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, ease: [0.25, 0.1, 0.25, 1] }}
            >
            
              <h2 className="mt-4 text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[var(--color-on-dark)] leading-tight">
                سوالات <span className="text-[var(--color-accent-400)] font-bold">متداول</span>
              </h2>

              

              <div className="mt-6 pt-5 border-t border-[var(--color-ink-700)]/80">
                
                <a
                  href="https://t.me/+989375525707"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-10 items-center justify-center gap-2 rounded-xl bg-[var(--color-accent-600)] hover:bg-[var(--color-accent-500)] text-white text-xs sm:text-sm font-semibold px-5 shadow-lg shadow-[var(--color-accent-900)]/40 transition-colors"
                >
                  <Send className="w-4 h-4 -rotate-45" />
                  ارتباط در تلگرام با واحد فنی
                </a>
              </div>
            </motion.div>
          </div>

          {/* لیست آکاردئونی سوالات */}
          <div className="lg:col-span-7">
            <div className="space-y-2.5 sm:space-y-3">
              {faqs.map((faq, i) => {
                const isOpen = open === i;
                return (
                  <motion.div
                    key={faq.q}
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{
                      duration: 0.3,
                      ease: [0.25, 0.1, 0.25, 1],
                      delay: i * 0.03,
                    }}
                    className={`overflow-hidden rounded-xl border transition-colors ${
                      isOpen
                        ? "bg-[var(--color-ink-800)]/90 border-[var(--color-accent-500)]/40 shadow-md shadow-[var(--color-accent-900)]/20"
                        : "bg-[var(--color-ink-800)]/40 hover:bg-[var(--color-ink-800)]/60 border-[var(--color-ink-700)]/60"
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => setOpen(isOpen ? null : i)}
                      className="flex w-full items-center justify-between gap-3 px-4 py-3.5 sm:px-5 sm:py-4 text-right"
                      aria-expanded={isOpen}
                    >
                      <div className="flex items-center gap-3">
                        <span
                          className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-lg text-xs font-bold transition-colors ${
                            isOpen
                              ? "bg-[var(--color-accent-500)]/20 text-[var(--color-accent-400)]"
                              : "bg-[var(--color-ink-700)]/60 text-[var(--color-on-dark-muted)]"
                          }`}
                        >
                          {toPersianDigits(i + 1)}
                        </span>
                        <span
                          className={`text-xs sm:text-sm md:text-base font-medium transition-colors ${
                            isOpen
                              ? "text-[var(--color-accent-300)] font-semibold"
                              : "text-[var(--color-on-dark)]"
                          }`}
                        >
                          {faq.q}
                        </span>
                      </div>

                      <span
                        className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-md transition-transform duration-200 ${
                          isOpen
                            ? "rotate-180 text-[var(--color-accent-400)]"
                            : "text-[var(--color-on-dark-muted)]"
                        }`}
                        aria-hidden="true"
                      >
                        <ChevronDown className="w-4 h-4" />
                      </span>
                    </button>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          key="answer"
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{
                            duration: 0.25,
                            ease: [0.25, 0.1, 0.25, 1],
                          }}
                          className="overflow-hidden"
                        >
                          <div className="px-4 pb-4 sm:px-5 sm:pb-4.5 pt-1 text-[var(--color-on-dark-body)] border-t border-[var(--color-ink-700)]/50">
                            <p className="text-xs sm:text-sm leading-6 sm:leading-7 font-light">
                              {faq.a}
                            </p>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
