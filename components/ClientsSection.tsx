import {
  Building2,
  Construction,
  Factory,
  Milk,
  Pickaxe,
  Tractor,
  UserRound,
  Wheat,
} from "lucide-react";

const targetIndustries = [
  { title: "نفت، گاز و پتروشیمی", icon: Factory },
  { title: "معادن", icon: Pickaxe },
  { title: "راهداری", icon: Construction },
  { title: "شهرداری", icon: Building2 },
  { title: "کشت و صنعت", icon: Tractor },
  { title: "دامداری", icon: Milk },
  { title: "کشاورزان", icon: Wheat },
  { title: "اشخاص حقیقی", icon: UserRound },
];

export default function ClientsSection() {
  return (
    <section
      dir="rtl"
      aria-labelledby="industries-title"
      className="border-t border-line bg-page py-16 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <h2
          id="industries-title"
          className="mb-8 text-center text-2xl font-black tracking-tight text-ink sm:mb-12 sm:text-3xl lg:text-4xl"
        >
          صنایع و همکاران <span className="text-accent-600">هدف ما</span>
        </h2>

        <ul className="isolate grid auto-rows-fr grid-cols-2 gap-[var(--gap)] [--gap:1rem] sm:[--gap:1.5rem] lg:grid-cols-4">
          {targetIndustries.map(({ title, icon: Icon }, index) => (
            <li key={title} className="group relative min-w-0">
              {index % 4 !== 3 && (
                <span
                  aria-hidden="true"
                  className={`pointer-events-none absolute top-1/2 right-full z-0 h-px w-[var(--gap)] items-center justify-center bg-accent-500/25 ${index % 2 === 0 ? "flex" : "hidden lg:flex"}`}
                >
                  <span className="size-1.5 rounded-full bg-accent-500/40 transition-colors group-hover:bg-accent-500 sm:size-2" />
                </span>
              )}
              {index < targetIndustries.length - 2 && (
                <span
                  aria-hidden="true"
                  className={`pointer-events-none absolute top-[calc(100%-0.25rem)] left-1/2 z-0 flex h-[calc(var(--gap)+0.25rem)] w-px items-center justify-center bg-accent-500/25 ${index >= 4 ? "lg:hidden" : ""}`}
                >
                  <span className="size-1.5 shrink-0 translate-y-0.5 rounded-full bg-accent-500/40 transition-colors group-hover:bg-accent-500 sm:size-2" />
                </span>
              )}
              <div className="relative z-10 flex h-full flex-col items-center justify-center gap-3 rounded-2xl border border-line bg-raised px-3 py-5 text-center shadow-sm transition-all duration-300 group-hover:border-accent-400 group-hover:shadow-md motion-safe:group-hover:-translate-y-1 sm:px-5 sm:py-6">
                <span className="grid size-12 place-items-center rounded-2xl bg-accent-50 transition-colors duration-300 group-hover:bg-accent-100 sm:size-14">
                  <Icon aria-hidden="true" strokeWidth={1.8} className="size-6 text-accent-600 transition-colors duration-300 group-hover:text-accent-800 sm:size-7" />
                </span>
                <span className="text-sm leading-6 font-bold text-balance text-ink sm:text-base">
                  {title}
                </span>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
