"use client";

import { Eyebrow, Reveal } from "@/components/shared";
import { NAME, STORY, TITLE } from "@/lib/firm";
import { BASE } from "@/lib/site";

export default function About() {
  return (
    <section id="about" className="relative bg-navy py-24 text-white md:py-32" data-testid="about">
      <div className="container-x">
        <div className="max-w-3xl">
          <Eyebrow>About the Firm</Eyebrow>
          <Reveal as="h2" className="font-serif text-4xl font-light leading-tight tracking-tight md:text-6xl">
            The story of {NAME}
          </Reveal>
          <Reveal delay={0.1} className="mt-6 text-lg leading-relaxed text-white/60">
            A global life shaped by conflict, scholarship and service — now devoted to human rights and access to justice in Canada.
          </Reveal>
        </div>

        <div className="mt-20 grid grid-cols-1 gap-16 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-28">
              <div className="img-zoom relative border border-white/10">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={`${BASE}/img/lawyer.jpg`}
                  loading="lazy"
                  decoding="async"
                  alt={`${NAME}, Barrister & Solicitor, at his Osgoode Hall Law School LL.M. graduation`}
                  className="aspect-[4/5] w-full object-cover object-top"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-navy-dark/90 to-transparent p-6">
                  <p className="font-serif text-2xl">{NAME}</p>
                  <p className="font-mono text-[11px] uppercase tracking-overline text-gold">{TITLE} · Ontario</p>
                </div>
              </div>
            </div>
          </div>
          <div className="lg:col-span-7">
            <div className="flex flex-col">
              {STORY.map((s, i) => (
                <Reveal
                  key={s.num}
                  delay={0.05 * i}
                  className="grid grid-cols-[auto_1fr] gap-6 border-t border-white/10 py-10 first:border-t-0 first:pt-0 md:gap-10"
                >
                  <span className="font-serif text-3xl font-light text-gold md:text-5xl">{s.num}</span>
                  <div>
                    <h3 className="font-serif text-2xl font-light tracking-tight md:text-3xl">{s.heading}</h3>
                    <p className="mt-4 leading-relaxed text-white/65">{s.body}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
