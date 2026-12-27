import { House, type LucideIcon } from "lucide-react";
import Link from "next/link";

type ComingSoonPageProps = {
  icon: LucideIcon;
  title: string;
  description: string;
};

export default function ComingSoonPage({ icon: Icon, title, description }: ComingSoonPageProps) {
  return (
    <section className="grid min-h-screen place-items-center bg-linear-to-b from-accent-50 to-white px-5 pt-28 pb-12 lg:pt-32">
      <div className="w-full max-w-lg rounded-3xl border border-accent-100 bg-white px-6 py-10 text-center shadow-xl shadow-accent-700/5 sm:p-12">
        <div className="mx-auto grid size-20 place-items-center rounded-3xl bg-accent-50 text-accent-700">
          <Icon size={40} strokeWidth={1.6} aria-hidden="true" />
        </div>
        <h1 className="mt-6 text-2xl font-bold text-ink sm:text-3xl">{title}</h1>
        <p className="mt-4 text-base leading-8 text-body">
          در حال آماده‌سازی این بخش هستیم. {description}
        </p>
        <Link
          href="/"
          className="mt-8 inline-flex items-center gap-2 rounded-full bg-accent-700 px-6 py-3 text-sm text-white transition-colors hover:bg-accent-800"
        >
          <House size={18} aria-hidden="true" />
          بازگشت به صفحه اصلی
        </Link>
      </div>
    </section>
  );
}
