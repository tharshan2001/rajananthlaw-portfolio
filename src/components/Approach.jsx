"use client";

import { Eyebrow, Reveal } from "@/components/shared";
import { IMG_CITY, PRINCIPLES, STATS } from "@/lib/firm";

export default function Approach() {
  return (
    <section id="approach" data-testid="approach">
      <div className="relative overflow-hidden bg-navy-dark py-20 text-white md:py-24">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img {...IMG_CITY} sizes="100vw" alt="" aria-hidden="true" loading="lazy" fetchPriority="low" decoding="async" className="absolute inset-0 h-full w-full object-cover opacity-20" />
        <div className="absolute inset-0 bg-navy-dark/70" />
        <div className="container-x relative z-10">
          <div className="grid grid-cols-2 gap-y-12 md:grid-cols-4">
            {STATS.map((s, i) => (
              <Reveal key={s.label} delay={0.08 * i} className="border-l border-white/15 pl-6">
                <p className="font-serif text-5xl font-light text-gold md:text-6xl">{s.value}</p>
                <p className="mt-3 max-w-[14ch] text-sm text-white/65">{s.label}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </div>

      <div className="bg-stone py-24 md:py-32">
        <div className="container-x">
          <Eyebrow>Our Approach</Eyebrow>
          <Reveal as="h2" className="max-w-3xl font-serif text-4xl font-light leading-tight tracking-tight text-navy md:text-6xl">
            Principles that guide every case we take.
          </Reveal>
          <div className="mt-16 grid grid-cols-1 gap-px overflow-hidden border border-navy/10 bg-navy/10 md:grid-cols-3">
            {PRINCIPLES.map((p, i) => {
              const Icon = p.icon;
              return (
                <Reveal key={p.title} delay={0.08 * i} className="group bg-cream p-10">
                  <Icon className="h-8 w-8 text-navy transition-colors duration-300 group-hover:text-gold" strokeWidth={1.4} />
                  <h3 className="mt-8 font-serif text-2xl font-light tracking-tight text-navy">{p.title}</h3>
                  <p className="mt-4 leading-relaxed text-navy/60">{p.body}</p>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
