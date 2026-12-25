import Link from "next/link";
import { ArrowLeft, Cable, Network, Activity } from "lucide-react";

export const metadata = { title: "عیب‌یابی پروتکل CANBUS ماشین‌آلات" };

const checks = [
  {
    icon: Network,
    title: "شناسایی اختلال ارتباطی",
    text: "خطاهای ثبت‌شده در کنترلرها را بررسی می‌کنیم تا مشخص شود ارتباط کدام واحدها با نمایشگر یا کنترلر موتور قطع می‌شود.",
  },
  {
    icon: Cable,
    title: "بررسی مسیر سیم‌کشی",
    text: "سوکت‌ها، خطوط CAN-H و CAN-L و مقاومت‌های انتهای شبکه را بررسی می‌کنیم تا محل قطعی یا اتصال کوتاه مشخص شود.",
  },
  {
    icon: Activity,
    title: "آزمون پایداری شبکه",
    text: "پس از رفع عیب، شکل موج سیگنال‌ها و تبادل داده بین کنترلرها را در شرایطی که خطا رخ می‌داد دوباره ارزیابی می‌کنیم.",
  },
];

export default function CanbusPage() {
  return (
    <main dir="rtl" className="bg-page pb-20 text-ink">
      <div className="bg-ink-800 px-5 pt-40 pb-16 text-white">
        <div className="mx-auto max-w-6xl">
          <Link href="/services" className="text-sm text-accent-300">خدمات تخصصی</Link>
          <h1 className="mt-4 text-3xl leading-normal font-black md:text-5xl">{metadata.title}</h1>
          <p className="mt-5 max-w-2xl leading-8 text-neutral-100">
            اگر اطلاعات موتور از روی نمایشگر ناپدید می‌شود یا چند کنترلر هم‌زمان خطای ارتباطی می‌دهند، بررسی شبکه CANBUS به تشخیص منشأ اختلال پیش از تعویض قطعات کمک می‌کند.
          </p>
        </div>
      </div>
      <div className="mx-auto max-w-6xl px-5 pt-12">
        <div className="grid gap-5 md:grid-cols-3">
          {checks.map(({ icon: Icon, title, text }) => (
            <article key={title} className="rounded-2xl border border-line bg-raised p-6">
              <Icon className="size-8 text-accent-600" />
              <h2 className="mt-5 text-lg font-bold">{title}</h2>
              <p className="mt-3 text-sm leading-7 text-body">{text}</p>
            </article>
          ))}
        </div>
        <Link href="/contact" className="mt-8 inline-flex items-center gap-3 rounded-xl bg-accent-600 px-6 py-3 font-bold text-white hover:bg-accent-700">
          درخواست عیب‌یابی شبکه <ArrowLeft size={18} />
        </Link>
      </div>
    </main>
  );
}
