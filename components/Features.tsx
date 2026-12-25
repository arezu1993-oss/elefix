import Link from "next/link";
import { FileUp } from "lucide-react";

export default function Features() {
  return (
    <section
      dir="rtl"
      aria-labelledby="features-title"
      className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24"
    >
      <div
        className="relative isolate overflow-hidden rounded-3xl px-5 py-16 text-center sm:px-10 sm:py-20 lg:py-28"
        style={{ backgroundColor: "#0a0f0d" }}
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-1/3 left-1/2 -z-10 h-4/5 w-4/5 -translate-x-1/2 rounded-full bg-emerald-500/15 blur-3xl"
        />
        <h2
          id="features-title"
          className="text-2xl leading-relaxed font-black text-balance text-white sm:text-4xl lg:text-5xl"
        >
          آیا ماشین آلات شما متوقف شده است؟
        </h2>
        <Link
          href="/contact"
          className="mt-8 inline-flex max-w-full items-center justify-center gap-3 rounded-2xl bg-[var(--color-accent-600)] px-5 py-4 text-base leading-7 font-bold text-white shadow-lg shadow-black/25 transition-colors duration-300 hover:bg-[var(--color-accent-500)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white sm:mt-10 sm:px-8 sm:py-5 sm:text-lg"
        >
          <FileUp aria-hidden="true" className="size-6 shrink-0" />
          <span className="text-balance">ارسال مدارک فنی و شرح خرابی برای بررسی اولیه</span>
        </Link>
      </div>
    </section>
  );
}
