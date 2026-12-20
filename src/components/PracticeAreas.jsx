"use client";

import { ArrowUpRight } from "@/components/icons";
import { AREAS } from "@/lib/content";
import { BookButton, Eyebrow, Reveal } from "@/components/shared";
import { IMG_CITY, IMG_HERO, IMG_OFFICE } from "@/lib/firm";

export function AreaCard({ area, image, large = false }) {
  return (
    <Reveal
      className={`group relative flex flex-col justify-between border border-navy/10 bg-white p-8 transition-colors duration-500 hover:border-gold ${
        large ? "md:row-span-2 md:p-12" : "p-8"
      }`}
    >
      <div className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100" aria-hidden="true">
        {image && (
          <>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img {...image} sizes="(min-width: 768px) 50vw, 100vw" alt="" loading="lazy" fetchPriority="low" decoding="async" className="h-full w-full object-cover" />
            <div className="absolute inset-0 bg-navy/85" />
          </>
        )}
      </div>
      <div className="relative z-10">
        <div className="flex items-start justify-between">
          <span className="font-mono text-xs tracking-overline text-gold">{area.index}</span>
          <ArrowUpRight className="h-6 w-6 text-navy/30 transition-all duration-500 group-hover:rotate-0 group-hover:text-gold" />
        </div>
        <h3
          className={`mt-6 font-serif font-light tracking-tight text-navy transition-colors duration-500 group-hover:text-white ${
            large ? "text-4xl md:text-5xl" : "text-3xl"
          }`}
        >
          {area.title}
        </h3>
        <p className="mt-4 max-w-md text-sm leading-relaxed text-navy/60 transition-colors duration-500 group-hover:text-white/70">
          {area.blurb}
        </p>
      </div>
      <ul className="relative z-10 mt-8 space-y-3 border-t border-navy/10 pt-6 transition-colors duration-500 group-hover:border-white/20">
        {area.services.map((s) => (
          <li key={s} className="flex items-center gap-3 text-sm text-navy/75 transition-colors duration-500 group-hover:text-white/85">
            <span className="h-1 w-1 shrink-0 bg-gold" />
            {s}
          </li>
        ))}
      </ul>
    </Reveal>
  );
}

export default function PracticeAreas() {
  return (
    <section id="practice" className="relative bg-cream py-24 md:py-32" data-testid="practice-areas">
      <div className="container-x">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <Eyebrow>What We Practice</Eyebrow>
            <Reveal as="h2" className="font-serif text-4xl font-light leading-tight tracking-tight text-navy md:text-6xl">
              Three disciplines. One relentless standard of advocacy.
            </Reveal>
          </div>
          <Reveal delay={0.1} className="shrink-0">
            <BookButton variant="outline" testid="practice-book-cta" />
          </Reveal>
        </div>
        <div className="mt-16 grid grid-cols-1 gap-4 md:grid-cols-2">
          <AreaCard area={AREAS[0]} image={IMG_OFFICE} large />
          <AreaCard area={AREAS[1]} image={IMG_CITY} />
          <AreaCard area={AREAS[2]} image={IMG_HERO} />
        </div>
      </div>
    </section>
  );
}
