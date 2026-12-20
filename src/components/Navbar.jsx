"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, Phone, X } from "@/components/icons";
import { BookButton, Brand } from "@/components/shared";
import { EASE, NAV, PHONE, PHONE_RAW } from "@/lib/firm";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: EASE }}
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-500 ${
        scrolled ? "border-b border-navy/10 bg-white/80 backdrop-blur-xl" : "border-b border-transparent bg-transparent"
      }`}
      data-testid="navbar"
    >
      <div className="container-x flex h-20 items-center justify-between">
        <Brand dark={!scrolled} />
        <nav className="hidden items-center gap-9 lg:flex" aria-label="Primary">
          {NAV.map((l) => (
            <a
              key={l.href}
              href={l.href}
              data-testid={`nav-${l.href.replace("#", "")}`}
              className={`link-underline font-mono text-[11px] uppercase tracking-overline transition-colors ${
                scrolled ? "text-navy/70 hover:text-navy" : "text-white/75 hover:text-white"
              }`}
            >
              {l.label}
            </a>
          ))}
        </nav>
        <div className="hidden items-center gap-5 lg:flex">
          <a
            href={`tel:${PHONE_RAW}`}
            data-testid="nav-phone"
            className={`flex items-center gap-2 font-mono text-[11px] uppercase tracking-overline transition-colors hover:text-gold ${
              scrolled ? "text-navy/70" : "text-white/75"
            }`}
          >
            <Phone className="h-3.5 w-3.5" aria-hidden="true" />
            {PHONE}
          </a>
          <BookButton variant={scrolled ? "navy" : "gold"} testid="nav-book-cta" />
        </div>
        <button
          type="button"
          className={`lg:hidden ${scrolled ? "text-navy" : "text-white"}`}
          onClick={() => setMenuOpen((v) => !v)}
          aria-label="Toggle menu"
          data-testid="mobile-menu-toggle"
        >
          {menuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.4, ease: EASE }}
            className="overflow-hidden border-t border-navy/10 bg-white/95 backdrop-blur-xl lg:hidden"
            data-testid="mobile-menu"
          >
            <div className="container-x flex flex-col gap-1 py-6">
              {NAV.map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  onClick={() => setMenuOpen(false)}
                  className="border-b border-navy/5 py-3 font-serif text-2xl text-navy"
                  data-testid={`mobile-nav-${l.href.replace("#", "")}`}
                >
                  {l.label}
                </a>
              ))}
              <div className="mt-4">
                <BookButton variant="gold" className="w-full justify-center" testid="mobile-book-cta" />
              </div>
              <a
                href={`tel:${PHONE_RAW}`}
                className="mt-3 flex items-center justify-center gap-2 font-mono text-[11px] uppercase tracking-overline text-navy/70"
              >
                <Phone className="h-3.5 w-3.5" /> {PHONE}
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
