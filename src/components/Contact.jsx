"use client";

import { Clock, Mail, MapPin, Phone } from "@/components/icons";
import { BookButton, Eyebrow, Reveal } from "@/components/shared";
import { ADDRESS_SHORT, EMAIL, FIRM, HOURS, MAP_SRC, PHONE, PHONE_RAW } from "@/lib/firm";

export function ContactItem({ icon: Icon, label, value, href, testid }) {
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

export default function Contact() {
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
