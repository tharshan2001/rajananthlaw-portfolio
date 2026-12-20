"use client";

import { AREAS } from "@/lib/content";
import { Contact } from "@/components/Contact";
import { Brand } from "@/components/shared";
import { ADDRESS_FULL, EMAIL, FIRM, HOURS, NAV, PHONE, PHONE_RAW, TAGLINE } from "@/lib/firm";

export default function Footer() {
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
