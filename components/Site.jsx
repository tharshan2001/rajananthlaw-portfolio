"use client";

import { createContext, useCallback, useContext, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useScroll, useTransform } from "framer-motion";
import Marquee from "react-fast-marquee";
import { ReactLenis } from "lenis/react";
import * as Accordion from "@radix-ui/react-accordion";
import * as Dialog from "@radix-ui/react-dialog";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  ChevronDown,
  Clock,
  HeartHandshake,
  Mail,
  MapPin,
  Menu,
  Phone,
  Scale,
  ShieldCheck,
  X,
} from "lucide-react";

/* ───────────────────────── content ───────────────────────── */

const FIRM = "Law Office of Rajananth S";
const NAME = "Rajananth Srisachidanandam";
const TITLE = "Barrister & Solicitor";
const TAGLINE = "A fierce commitment to human rights and expanded access to justice.";
const PHONE_RAW = "6479864500";
const PHONE = "(647) 986-4500";
const EMAIL = "law@rajananthlaw.com";
const ADDRESS_FULL = "2020 Brimley Rd, Scarborough, ON M1S 4R7";
const ADDRESS_SHORT = "2020 Brimley Rd, Scarborough, ON";
const HOURS = "Mon – Fri · 9:00 AM – 6:00 PM";
const CALENDLY = "https://calendly.com/law-rajananthlaw";
const MAP_SRC = "https://www.google.com/maps?q=2020+Brimley+Rd,+Scarborough,+ON+M1S+4R7&output=embed";

const IMG_HERO =
  "https://images.unsplash.com/photo-1687289133469-b2a07a13b78b?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjA1Mjh8MHwxfHNlYXJjaHwxfHxsYXd5ZXIlMjBsZWdhbCUyMGZpcm0lMjBvZmZpY2V8ZW58MHx8fHwxNzg1NDg2MjgxfDA&ixlib=rb-4.1.0&q=85";
const IMG_CITY =
  "https://images.unsplash.com/photo-1517935706615-2717063c2225?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjAzMjd8MHwxfHNlYXJjaHwxfHx0b3JvbnRvJTIwY2l0eSUyMHNreWxpbmUlMjBhcmNoaXRlY3R1cmV8ZW58MHx8fHwxNzg1NDg2MjgxfDA&ixlib=rb-4.1.0&q=85";
const IMG_OFFICE =
  "https://images.unsplash.com/photo-1568092806323-8ec13dfa9b92?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjA1Mjh8MHwxfHNlYXJjaHw0fHxsYXd5ZXIlMjBsZWdhbCUyMGZpcm0lMjBvZmZpY2V8ZW58MHx8fHwxNzg1NDg2MjgxfDA&ixlib=rb-4.1.0&q=85";

const NAV = [
  { label: "Practice Areas", href: "#practice" },
  { label: "About", href: "#about" },
  { label: "Approach", href: "#approach" },
  { label: "FAQ", href: "#faq" },
  { label: "Contact", href: "#contact" },
];

const AREAS = [
  {
    id: "immigration",
    index: "01",
    title: "Immigration Law",
    blurb: "Building futures in Canada — from economic pathways to family reunification and appeals.",
    services: ["Economic Class Permanent Residency Pathways", "Family Class Sponsorship", "Judicial Review", "Temporary Resident Visas"],
  },
  {
    id: "refugee",
    index: "02",
    title: "Refugee Law",
    blurb: "Protecting those who seek safety, with urgency and unwavering advocacy at every stage.",
    services: ["Refugee Claim Applications", "Pre-Removal Risk Assessments (PRRA)", "CBSA Deferrals", "Judicial Review"],
  },
  {
    id: "criminal",
    index: "03",
    title: "Criminal Law",
    blurb: "A rigorous defence of your rights, your record, and your reputation before the court.",
    services: ["Summary Offences", "Bail Hearings", "Private Prosecution", "Provincial Offences"],
  },
];

const STATS = [
  { value: "3", label: "Master of Laws (LL.M.) degrees" },
  { value: "3", label: "Continents of professional experience" },
  { value: "100%", label: "Commitment to access to justice" },
  { value: "ON", label: "Licensed Barrister & Solicitor" },
];

const STORY = [
  {
    num: "01",
    heading: "Born of Resilience",
    body: "Born in Jaffna, Sri Lanka, Rajananth Srisachidanandam spent his early years — alongside his mother, younger sister and grandparents — navigating the complexities and hardships of the country's civil war. That firsthand experience with conflict and displacement instilled a lifelong resilience and a profound appreciation for the rule of law.",
  },
  {
    num: "02",
    heading: "An International Career",
    body: "After relocating to Colombo in the 1990s to pursue his education, he built an impressive international career spanning the Middle East and Sri Lanka — excelling in Human Resources Management and Anti-Money Laundering within the banking sector, and earning a BA (Hons) and an MBA in Human Resources.",
  },
  {
    num: "03",
    heading: "A Return to Law",
    body: "Driven by a desire to transition into high-level advocacy, Rajananth returned to law school in 2019, earning an LLB (Hons) from the University of London. In 2022, he migrated to Canada as a skilled professional and Permanent Resident, immediately embarking on the rigorous path to Canadian legal accreditation.",
  },
  {
    num: "04",
    heading: "Called to the Bar",
    body: "He furthered his specialization with three Master of Laws (LL.M.) degrees from Osgoode Hall Law School at York University, ultimately passing the Ontario Bar to become a licensed Barrister & Solicitor. Today he leverages his unique global background to serve the public in cases demanding a fierce commitment to human rights.",
  },
];

const PRINCIPLES = [
  {
    icon: ShieldCheck,
    title: "Rigorous & Prepared",
    body: "Every matter is met with meticulous preparation and a strategy built for the courtroom, not just the file.",
  },
  {
    icon: HeartHandshake,
    title: "Human-Centred",
    body: "Behind every case is a person and a future. We listen first, and we advocate with genuine care.",
  },
  {
    icon: Scale,
    title: "Access to Justice",
    body: "A fierce commitment to human rights and to widening the door of justice for those who need it most.",
  },
];

const FAQS = [
  {
    q: "Do you offer a free initial consultation?",
    a: "Yes. We offer a confidential initial consultation so we can understand your matter and explain your options clearly. You can book a time instantly through our online calendar.",
  },
  {
    q: "What areas of law does the firm practice?",
    a: "The firm focuses on three core areas: Immigration Law, Refugee Law, and Criminal Law — spanning permanent residency pathways, refugee claims and PRRAs, bail hearings, judicial review, and provincial offences.",
  },
  {
    q: "Do you serve clients outside of Scarborough?",
    a: "Yes. While our office is located in Scarborough, Ontario, we represent clients across the province and assist with federal immigration and refugee matters nationwide.",
  },
  {
    q: "How do I get started with my case?",
    a: "The simplest way is to book a consultation using the button at the top of the page. You can also call or email us directly and we will respond promptly.",
  },
  {
    q: "What should I bring to my consultation?",
    a: "Any documents relevant to your matter — correspondence from IRCC or CBSA, court notices, prior applications or decisions, and identification. If you're unsure, bring what you have and we'll guide you.",
  },
];

const MARQUEE = [
  "Immigration",
  "Refugee",
  "Criminal Defence",
  "Judicial Review",
  "Human Rights",
  "Access to Justice",
  "Permanent Residency",
  "Bail Hearings",
];

const EASE = [0.22, 1, 0.36, 1];

/* ───────────────────────── booking dialog ───────────────────────── */

const BookingContext = createContext({ open: () => {} });

function BookingProvider({ children }) {
  const [isOpen, setOpen] = useState(false);
  const open = useCallback(() => setOpen(true), []);

  return (
    <BookingContext.Provider value={{ open }}>
      {children}
      <Dialog.Root open={isOpen} onOpenChange={setOpen}>
        <Dialog.Portal>
          <Dialog.Overlay className="fixed inset-0 z-50 bg-black/80  data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0" />
          <Dialog.Content
            data-testid="calendly-dialog"
            className="fixed left-[50%] top-[50%] z-50 grid w-full translate-x-[-50%] translate-y-[-50%] border bg-background shadow-lg duration-200 data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[state=closed]:slide-out-to-left-1/2 data-[state=closed]:slide-out-to-top-[48%] data-[state=open]:slide-in-from-left-1/2 data-[state=open]:slide-in-from-top-[48%] sm:rounded-lg max-w-3xl w-[95vw] h-[85vh] p-0 gap-0 overflow-hidden rounded-none border-navy/20 bg-cream [&>button]:hidden"
          >
            <Dialog.Title className="sr-only">Book a consultation with {FIRM}</Dialog.Title>
            <Dialog.Description className="text-sm text-muted-foreground sr-only">
              Select a date and time to book your confidential legal consultation.
            </Dialog.Description>
            <div className="flex items-center justify-between border-b border-navy/10 bg-navy px-6 py-4">
              <div className="flex flex-col leading-tight">
                <span className="font-mono text-[10px] uppercase tracking-overline text-gold">{FIRM}</span>
                <span className="font-serif text-lg text-white">Book Your Consultation</span>
              </div>
              <Dialog.Close
                data-testid="calendly-close"
                aria-label="Close booking dialog"
                className="grid h-9 w-9 place-items-center border border-white/20 text-white/80 transition-colors duration-300 hover:border-gold hover:text-gold"
              >
                <X className="h-4 w-4" />
              </Dialog.Close>
            </div>
            {isOpen && (
              <iframe
                title="Calendly Booking"
                src={`${CALENDLY}?hide_gdpr_banner=1&background_color=fdfdfd&text_color=0b192c&primary_color=c5a059`}
                className="h-full w-full border-0"
                data-testid="calendly-iframe"
              />
            )}
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>
    </BookingContext.Provider>
  );
}

/* ───────────────────────── shared bits ───────────────────────── */

const BTN_VARIANTS = {
  gold: "bg-gold text-navy hover:bg-gold-soft",
  navy: "bg-navy text-white hover:bg-navy-dark",
  outline: "border border-navy/25 text-navy hover:border-navy hover:bg-navy hover:text-white",
  outlineLight: "border border-white/25 text-white hover:border-gold hover:text-gold",
};

function BookButton({ variant = "gold", className = "", label = "Book a Consultation", testid = "book-cta" }) {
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

function ScalesMark({ className = "" }) {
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

function Brand({ dark = false, className = "", onClick }) {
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

function Reveal({ children, className = "", delay = 0, y = 32, once = true, as = "div", ...rest }) {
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

function Eyebrow({ children }) {
  return (
    <Reveal className="mb-5 flex items-center gap-4">
      <span className="h-px w-12 bg-gold" />
      <span className="overline">{children}</span>
    </Reveal>
  );
}

/* ───────────────────────── navbar ───────────────────────── */

function Navbar() {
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

/* ───────────────────────── hero ───────────────────────── */

const HEADLINE = ["Advocacy rooted", "in resilience &", "the rule of law."];

const heroStagger = { hidden: {}, visible: { transition: { staggerChildren: 0.12, delayChildren: 0.35 } } };
const heroLine = { hidden: { y: "110%" }, visible: { y: "0%", transition: { duration: 1, ease: EASE } } };
const heroFade = {
  hidden: { y: 24, opacity: 0 },
  visible: (i = 0) => ({ y: 0, opacity: 1, transition: { duration: 0.8, delay: 0.8 + 0.12 * i, ease: EASE } }),
};

function Hero() {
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
          <img src={IMG_HERO} alt="Golden scales of justice" className="h-full w-full object-cover object-center opacity-70" />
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

/* ───────────────────────── marquee ───────────────────────── */

function MarqueeStrip() {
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

/* ───────────────────────── practice areas ───────────────────────── */

function AreaCard({ area, image, large = false }) {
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
            <img src={image} alt="" className="h-full w-full object-cover" />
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

function PracticeAreas() {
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

/* ───────────────────────── about ───────────────────────── */

function About() {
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
                  src="/lawyer.jpg"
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

/* ───────────────────────── approach ───────────────────────── */

function Approach() {
  return (
    <section id="approach" data-testid="approach">
      <div className="relative overflow-hidden bg-navy-dark py-20 text-white md:py-24">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={IMG_CITY} alt="" aria-hidden="true" className="absolute inset-0 h-full w-full object-cover opacity-20" />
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

/* ───────────────────────── faq ───────────────────────── */

function Faq() {
  return (
    <section id="faq" className="bg-cream py-24 md:py-32" data-testid="faq">
      <div className="container-x grid grid-cols-1 gap-16 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <div className="lg:sticky lg:top-28">
            <Eyebrow>Common Questions</Eyebrow>
            <Reveal as="h2" className="font-serif text-4xl font-light leading-tight tracking-tight text-navy md:text-5xl">
              Clarity before you commit.
            </Reveal>
            <Reveal delay={0.1} className="mt-6 leading-relaxed text-navy/60">
              Have a question that isn’t answered here? Book a confidential consultation and we’ll walk you through your options.
            </Reveal>
            <Reveal delay={0.15} className="mt-8">
              <BookButton variant="navy" testid="faq-book-cta" />
            </Reveal>
          </div>
        </div>
        <div className="lg:col-span-8">
          <Reveal>
            <Accordion.Root type="single" collapsible className="w-full" data-testid="faq-accordion">
              {FAQS.map((f, i) => (
                <Accordion.Item key={i} value={`item-${i}`} className="border-b border-navy/10" data-testid={`faq-item-${i}`}>
                  <Accordion.Header className="flex">
                    <Accordion.Trigger className="flex flex-1 items-center justify-between transition-all [&[data-state=open]>svg]:rotate-180 py-6 text-left font-serif text-xl font-light tracking-tight text-navy hover:text-gold hover:no-underline md:text-2xl">
                      {f.q}
                      <ChevronDown className="h-4 w-4 shrink-0 text-muted-foreground transition-transform duration-200" aria-hidden="true" />
                    </Accordion.Trigger>
                  </Accordion.Header>
                  <Accordion.Content className="overflow-hidden text-sm data-[state=closed]:animate-accordion-up data-[state=open]:animate-accordion-down">
                    <div className="pb-6 pt-0 text-base leading-relaxed text-navy/65">{f.a}</div>
                  </Accordion.Content>
                </Accordion.Item>
              ))}
            </Accordion.Root>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* ───────────────────────── contact + footer ───────────────────────── */

function ContactItem({ icon: Icon, label, value, href, testid }) {
  const body = (
    <div className="flex items-start gap-4">
      <span className="mt-1 grid h-10 w-10 shrink-0 place-items-center border border-white/15 text-gold">
        <Icon className="h-4 w-4" strokeWidth={1.6} />
      </span>
      <div>
        <p className="font-mono text-[10px] uppercase tracking-overline text-white/40">{label}</p>
        <p className="mt-1 text-lg text-white/90">{value}</p>
      </div>
    </div>
  );
  return href ? (
    <a href={href} data-testid={testid} className="block transition-colors duration-300 hover:text-gold">
      {body}
    </a>
  ) : (
    <div data-testid={testid}>{body}</div>
  );
}

function Contact() {
  return (
    <section id="contact" className="relative bg-navy-dark py-24 text-white md:py-32" data-testid="contact">
      <div className="container-x grid grid-cols-1 gap-16 lg:grid-cols-2">
        <div>
          <Eyebrow>Get in Touch</Eyebrow>
          <Reveal as="h2" className="font-serif text-4xl font-light leading-tight tracking-tight md:text-6xl">
            Let’s discuss your matter — confidentially.
          </Reveal>
          <Reveal delay={0.1} className="mt-6 max-w-md leading-relaxed text-white/60">
            Book a consultation online in seconds, or reach out directly. We respond promptly and treat every enquiry with discretion.
          </Reveal>
          <Reveal delay={0.15} className="mt-10">
            <BookButton variant="gold" testid="contact-book-cta" />
          </Reveal>
          <div className="mt-14 grid grid-cols-1 gap-8 sm:grid-cols-2">
            <ContactItem icon={Phone} label="Call" value={PHONE} href={`tel:${PHONE_RAW}`} testid="contact-phone" />
            <ContactItem icon={Mail} label="Email" value={EMAIL} href={`mailto:${EMAIL}`} testid="contact-email" />
            <ContactItem icon={MapPin} label="Office" value={ADDRESS_SHORT} href="#map" testid="contact-address" />
            <ContactItem icon={Clock} label="Hours" value={HOURS} testid="contact-hours" />
          </div>
        </div>
        <Reveal delay={0.1} id="map" className="min-h-[420px] border border-white/10">
          <iframe
            title={`${FIRM} office location`}
            src={MAP_SRC}
            className="h-full min-h-[420px] w-full grayscale invert-[0.9] contrast-[0.9]"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            data-testid="contact-map"
          />
        </Reveal>
      </div>
    </section>
  );
}

function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="bg-navy text-white" data-testid="footer">
      <div className="container-x py-20">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <Brand dark />
            <p className="mt-6 max-w-sm font-serif text-2xl font-light leading-snug text-white/80">{TAGLINE}</p>
          </div>
          <div className="md:col-span-3">
            <p className="font-mono text-[10px] uppercase tracking-overline text-gold">Navigate</p>
            <ul className="mt-6 space-y-3">
              {NAV.map((l) => (
                <li key={l.href}>
                  <a href={l.href} className="link-underline text-white/70 transition-colors hover:text-white">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div className="md:col-span-4">
            <p className="font-mono text-[10px] uppercase tracking-overline text-gold">Contact</p>
            <ul className="mt-6 space-y-3 text-white/70">
              <li>
                <a href={`tel:${PHONE_RAW}`} className="hover:text-white">
                  {PHONE}
                </a>
              </li>
              <li>
                <a href={`mailto:${EMAIL}`} className="hover:text-white">
                  {EMAIL}
                </a>
              </li>
              <li>{ADDRESS_FULL}</li>
              <li>{HOURS}</li>
            </ul>
          </div>
        </div>
        <div className="mt-16 flex flex-wrap gap-x-6 gap-y-2 border-t border-white/10 pt-8">
          {AREAS.map((a) => (
            <a
              key={a.id}
              href="#practice"
              className="link-underline font-mono text-[10px] uppercase tracking-overline text-white/40 transition-colors hover:text-gold"
            >
              {a.title}
            </a>
          ))}
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="container-x flex flex-col gap-4 py-6 md:flex-row md:items-center md:justify-between">
          <p className="text-xs text-white/40" suppressHydrationWarning>
            © {year} {FIRM}. All rights reserved.
          </p>
          <p className="max-w-2xl text-xs leading-relaxed text-white/40">
            The information on this website is for general purposes only and does not constitute legal advice. Contacting the firm does not create a solicitor-client relationship.
          </p>
        </div>
      </div>
    </footer>
  );
}

/* ───────────────────────── page ───────────────────────── */

export default function Site() {
  return (
    <ReactLenis root options={{ lerp: 0.09, smoothWheel: true, anchors: true }}>
      <BookingProvider>
        <div className="App relative min-h-screen bg-cream font-sans antialiased">
          <div className="noise-overlay" />
          <Navbar />
          <main>
            <Hero />
            <MarqueeStrip />
            <PracticeAreas />
            <About />
            <Approach />
            <Faq />
            <Contact />
          </main>
          <Footer />
        </div>
      </BookingProvider>
    </ReactLenis>
  );
}
