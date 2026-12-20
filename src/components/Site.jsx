"use client";

import { ReactLenis } from "lenis/react";
import { BookingProvider } from "@/components/booking";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import MarqueeStrip from "@/components/MarqueeStrip";
import PracticeAreas from "@/components/PracticeAreas";
import About from "@/components/About";
import Approach from "@/components/Approach";
import Faq from "@/components/Faq";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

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
