"use client";

import Image from "next/image";
import { useState } from "react";

type Brand = {
  name: string;
  slug: string;
  href?: string;
  textOnly?: boolean;
  showLabel?: boolean;
};

const brands: Brand[] = [
  { name: "CAT", slug: "cat", href: "https://www.caterpillar.com/" },
  { name: "John Deere", slug: "john-deere", href: "https://www.deere.com/en-us" },
  { name: "Atlas GmbH", slug: "atlas-gmbh", showLabel: true, href: "https://atlasgmbh.com/en/" },
  { name: "Terex", slug: "terex", href: "https://www.terex.com/" },
  { name: "Grove", slug: "grove", textOnly: true, href: "https://www.manitowoc.com/grove" },
  { name: "Valtra", slug: "valtra", textOnly: true, href: "https://www.valtra.com/int/en.html" },
  { name: "Claas", slug: "claas", href: "https://www.claas.com/de-de" },
  { name: "Sany", slug: "sany", href: "https://www.sanyglobal.com/product/" },
  { name: "Zoomlion", slug: "zoomlion", href: "https://en.zoomlion.com/" },
  { name: "Daewoo", slug: "daewoo", textOnly: true },
  { name: "Doosan", slug: "doosan" },
];

function Wordmark({ slug, name }: Brand) {
  if (slug === "grove") {
    return (
      <span className="text-[length:21cqw] tracking-tight text-[#4B5558]">
        GRO<span className="text-[#E30613]">V</span>E
      </span>
    );
  }

  if (slug === "valtra") {
    return (
      <span className="relative text-[length:19cqw] italic after:absolute after:inset-x-0 after:-bottom-0.5 after:h-0.5 after:bg-[#E30613]">
        {name}
      </span>
    );
  }

  return <span className="text-[length:15cqw] tracking-[0.06em]">{name}</span>;
}

function BrandLogo(brand: Brand) {
  const { name, slug, textOnly, showLabel } = brand;
  const [missing, setMissing] = useState(false);

  return (
    <>
      <div className="relative @container grid h-12 w-full max-w-[132px] place-items-center">
        {textOnly ? (
          <div className="font-sans leading-none font-black whitespace-nowrap text-[#111827] uppercase">
            <Wordmark {...brand} />
          </div>
        ) : missing ? (
          <span className="text-center font-bold text-ink">{name}</span>
        ) : (
          <Image
            src={`/images/brands/${slug}.svg`}
            alt={name}
            fill
            unoptimized
            className="object-contain"
            onError={() => setMissing(true)}
          />
        )}
      </div>
      {showLabel && !missing && (
        <span aria-hidden="true" className="text-center text-sm font-bold text-ink sm:text-base">
          {name}
        </span>
      )}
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
              className="relative flex h-32 min-w-0 basis-[calc((100%-0.75rem)/2)] flex-col items-center justify-center gap-2 rounded-2xl border border-line bg-raised px-5 py-5 shadow-sm transition duration-300 hover:-translate-y-0.5 hover:border-accent-500 hover:shadow-md sm:basis-[calc((100%-2rem)/3)] md:basis-[calc((100%-3rem)/4)] lg:basis-[calc((100%-5rem)/6)]"
            >
              {brand.href ? (
                <a
                  href={brand.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={brand.name}
                  className="absolute inset-0 flex flex-col items-center justify-center gap-2 rounded-[inherit] p-5"
                >
                  <BrandLogo {...brand} />
                </a>
              ) : (
                <BrandLogo {...brand} />
              )}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
