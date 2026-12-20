"use client";

import Marquee from "react-fast-marquee";
import { MARQUEE } from "@/lib/firm";

export default function MarqueeStrip() {
  return (
    <section className="border-y border-white/10 bg-navy py-8 md:py-10" data-testid="marquee" aria-hidden="true">
      <Marquee speed={45} gradient={false} autoFill>
        {MARQUEE.map((word, i) => (
          <div key={i} className="flex items-center">
            <span className="px-8 font-serif text-4xl font-light italic text-white/90 md:text-6xl">{word}</span>
            <span className="text-gold text-3xl md:text-5xl">*</span>
          </div>
        ))}
      </Marquee>
    </section>
  );
}
