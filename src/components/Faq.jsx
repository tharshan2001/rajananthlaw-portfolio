"use client";

import * as Accordion from "@radix-ui/react-accordion";
import { ChevronDown } from "@/components/icons";
import { FAQS } from "@/lib/content";
import { BookButton, Eyebrow, Reveal } from "@/components/shared";

export default function Faq() {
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
