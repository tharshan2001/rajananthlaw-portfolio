"use client";

import { useContext } from "react";
import { motion } from "framer-motion";
import { ArrowRight } from "@/components/icons";
import { BookingContext } from "@/components/booking";
import { EASE, FIRM, TITLE } from "@/lib/firm";

export const BTN_VARIANTS = {
  gold: "bg-gold text-navy hover:bg-gold-soft",
  navy: "bg-navy text-white hover:bg-navy-dark",
  outline: "border border-navy/25 text-navy hover:border-navy hover:bg-navy hover:text-white",
  outlineLight: "border border-white/25 text-white hover:border-gold hover:text-gold",
};

export function BookButton({ variant = "gold", className = "", label = "Book a Consultation", testid = "book-cta" }) {
  const { open } = useContext(BookingContext);
  return (
    <button
      type="button"
      onClick={open}
      data-testid={testid}
      className={`group relative inline-flex items-center gap-2.5 px-6 py-3 font-mono text-xs uppercase tracking-overline transition-colors duration-300 ${BTN_VARIANTS[variant]} ${className}`}
    >
      {label}
      <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
    </button>
  );
}

export function ScalesMark({ className = "" }) {
  return (
    <svg
      viewBox="0 0 64 64"
      className={className}
      fill="none"
      stroke="#C5A059"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <line x1="32" y1="10" x2="32" y2="50" />
      <line x1="17" y1="16" x2="47" y2="16" />
      <circle cx="32" cy="11.5" r="2.4" fill="#C5A059" stroke="none" />
      <line x1="17" y1="16" x2="12" y2="30" />
      <line x1="17" y1="16" x2="22" y2="30" />
      <line x1="47" y1="16" x2="42" y2="30" />
      <line x1="47" y1="16" x2="52" y2="30" />
      <path d="M10 30 A7 7 0 0 0 24 30 Z" />
      <path d="M40 30 A7 7 0 0 0 54 30 Z" />
      <line x1="23" y1="50" x2="41" y2="50" />
      <line x1="26" y1="50" x2="24" y2="54" />
      <line x1="38" y1="50" x2="40" y2="54" />
      <line x1="22" y1="54" x2="42" y2="54" />
    </svg>
  );
}

export function Brand({ dark = false, className = "", onClick }) {
  return (
    <a
      href="#top"
      onClick={onClick}
      data-testid="brand-logo"
      className={`group inline-flex items-center gap-3 ${className}`}
      aria-label={`${FIRM} — home`}
    >
      <span className="grid h-10 w-10 place-items-center border border-gold/40 transition-colors duration-300 group-hover:border-gold">
        <ScalesMark className="h-6 w-6" />
      </span>
      <span className="flex flex-col leading-none">
        <span className={`font-serif text-lg font-medium leading-tight tracking-tight ${dark ? "text-white" : "text-navy"}`}>
          {FIRM}
        </span>
        <span className="font-mono text-[9px] uppercase tracking-overline text-gold">{TITLE}</span>
      </span>
    </a>
  );
}

export function Reveal({ children, className = "", delay = 0, y = 32, once = true, as = "div", ...rest }) {
  const Tag = motion[as] || motion.div;
  return (
    <Tag
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once, margin: "-80px" }}
      transition={{ duration: 0.8, delay, ease: EASE }}
      {...rest}
    >
      {children}
    </Tag>
  );
}

export function Eyebrow({ children }) {
  return (
    <Reveal className="mb-5 flex items-center gap-4">
      <span className="h-px w-12 bg-gold" />
      <span className="overline">{children}</span>
    </Reveal>
  );
}
