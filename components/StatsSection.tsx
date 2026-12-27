"use client";

import Image from "next/image";
import { useState } from "react";

const brands = [
  { name: "CAT", slug: "cat" },
  { name: "John Deere", slug: "john-deere" },
  { name: "Atlas GmbH", slug: "atlas-gmbh" },
  { name: "Terex", slug: "terex" },
  { name: "Grove", slug: "grove", textOnly: true },
  { name: "Valtra", slug: "valtra", textOnly: true },
  { name: "CLAAS", slug: "claas" },
  { name: "SANY", slug: "sany" },
  { name: "Zoomlion", slug: "zoomlion" },
  { name: "Daewoo", slug: "daewoo", textOnly: true },
  { name: "Doosan", slug: "doosan" },
];

function BrandLogo({ name, slug, textOnly }: (typeof brands)[number]) {
  const [missing, setMissing] = useState(false);

  if (textOnly || missing) {
    return (
      <span className="grid h-14 w-full max-w-32 place-items-center text-center text-xl leading-tight font-black tracking-tight text-accent-600 sm:text-2xl">
        {name}
      </span>
    );
  }

  return (
    <>
      <div className="relative grid h-14 w-full max-w-32 place-items-center">
        <Image
          src={`/images/brands/${slug}.svg`}
          alt=""
          fill
          unoptimized
          className="object-contain"
          onError={() => setMissing(true)}
        />
      </div>
      <span className="text-center text-sm font-bold text-ink sm:text-base">
        {name}
      </span>
    </>
  );
}

export default function StatsSection() {
  return (
    <section dir="rtl" aria-labelledby="brands-title" className="bg-page py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8 text-center sm:mb-12">
          <div className="mx-auto mb-4 h-1 w-12 rounded-full bg-accent-500" />
          <h2 id="brands-title" className="text-2xl font-black tracking-tight text-ink sm:text-3xl lg:text-4xl">
            برندهای <span className="text-accent-600">تحت پوشش</span>
          </h2>
        </div>

        <ul className="flex flex-wrap justify-center gap-3 sm:gap-4">
          {brands.map((brand) => (
            <li
              key={brand.slug}
              dir="ltr"
              className="group flex min-w-0 basis-[calc((100%-0.75rem)/2)] flex-col items-center gap-4 rounded-2xl border border-line bg-raised px-4 py-6 shadow-sm transition-all duration-300 hover:border-accent-500 hover:shadow-lg sm:basis-[calc((100%-2rem)/3)] md:basis-[calc((100%-3rem)/4)] lg:basis-[calc((100%-5rem)/6)]"
            >
              <BrandLogo {...brand} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
