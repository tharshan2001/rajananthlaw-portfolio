"use client";

import * as Dialog from "@radix-ui/react-dialog";
import { createContext, useCallback, useState } from "react";
import { X } from "@/components/icons";
import { CALENDLY, FIRM } from "@/lib/firm";

export const BookingContext = createContext({ open: () => {} });

export function BookingProvider({ children }) {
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
