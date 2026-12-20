"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowDown } from "@/components/icons";
import { BookButton } from "@/components/shared";
import { EASE, IMG_HERO, NAME, TAGLINE } from "@/lib/firm";

export const HEADLINE = ["Advocacy rooted", "in resilience &", "the rule of law."];

export const heroStagger = { hidden: {}, visible: { transition: { staggerChildren: 0.12, delayChildren: 0.35 } } };
export const heroLine = { hidden: { y: "110%" }, visible: { y: "0%", transition: { duration: 1, ease: EASE } } };
export const heroFade = {
  hidden: { y: 24, opacity: 0 },
  visible: (i = 0) => ({ y: 0, opacity: 1, transition: { duration: 0.8, delay: 0.8 + 0.12 * i, ease: EASE } }),
};

export default function Hero() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const imgY = useTransform(scrollYProgress, [0, 1], ["0%", "28%"]);
  const imgScale = useTransform(scrollYProgress, [0, 1], [1, 1.15]);
  const textY = useTransform(scrollYProgress, [0, 1], ["0%", "-12%"]);

  return (
    <section ref={ref} id="top" className="relative min-h-[100svh] overflow-hidden bg-navy-dark text-white" data-testid="hero">
      <motion.div
        style={{ y: imgY, scale: imgScale }}
        className="pointer-events-none absolute right-0 top-0 h-full w-full md:w-[54%]"
      >
        <div className="relative h-full w-full">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img {...IMG_HERO} sizes="(min-width: 768px) 54vw, 100vw" alt="Golden scales of justice" fetchPriority="high" decoding="async" className="h-full w-full object-cover object-center opacity-70" />
          <div className="absolute inset-0 bg-gradient-to-r from-navy-dark via-navy-dark/70 to-navy-dark/10" />
          <div className="absolute inset-0 bg-gradient-to-t from-navy-dark via-transparent to-navy-dark/30" />
        </div>
      </motion.div>
      <div className="pointer-events-none absolute inset-x-6 top-24 bottom-8 border border-white/5 md:inset-x-10 lg:inset-x-16" />

      <motion.div style={{ y: textY }} className="container-x relative z-10 flex min-h-[100svh] flex-col justify-center pt-28 pb-20">
        <motion.div initial="hidden" animate="visible" variants={heroFade} className="mb-8 flex items-center gap-4">
          <span className="h-px w-12 bg-gold" />
          <span className="overline text-gold">Immigration · Refugee · Criminal Law</span>
        </motion.div>

        <motion.h1
          variants={heroStagger}
          initial="hidden"
          animate="visible"
          className="max-w-4xl font-serif text-[clamp(2.75rem,8vw,6.5rem)] font-light leading-[0.98] tracking-tight"
        >
          {HEADLINE.map((line, i) => (
            <span key={i} className="reveal-line">
              <motion.span variants={heroLine} className="block">
                {line}
              </motion.span>
            </span>
          ))}
        </motion.h1>

        <motion.p
          custom={0}
          variants={heroFade}
          initial="hidden"
          animate="visible"
          className="mt-8 max-w-xl text-base leading-relaxed text-white/70 md:text-lg"
        >
          {TAGLINE} Led by {NAME}, a licensed Ontario Barrister &amp; Solicitor serving clients across Scarborough and the province.
        </motion.p>

        <motion.div custom={1} variants={heroFade} initial="hidden" animate="visible" className="mt-10 flex flex-wrap items-center gap-4">
          <BookButton variant="gold" testid="hero-book-cta" />
          <a href="#practice" data-testid="hero-explore" className="link-underline font-mono text-xs uppercase tracking-overline text-white/80">
            Explore Practice Areas
          </a>
        </motion.div>
      </motion.div>

      <motion.a
        href="#practice"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.6, duration: 1 }}
        className="absolute bottom-8 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-2 text-white/50"
        aria-label="Scroll down"
      >
        <span className="font-mono text-[10px] uppercase tracking-overline">Scroll</span>
        <motion.span animate={{ y: [0, 8, 0] }} transition={{ repeat: Infinity, duration: 1.8, ease: "easeInOut" }}>
          <ArrowDown className="h-4 w-4" />
        </motion.span>
      </motion.a>
    </section>
  );
}
