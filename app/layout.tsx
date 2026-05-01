"use client";

import "./globals.css";
import { Playfair_Display, Inter } from "next/font/google";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";

gsap.registerPlugin(ScrollTrigger);

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-display",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-body",
  display: "swap",
});

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const loaderRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Detect touch devices — disable custom cursor
    if ("ontouchstart" in window || navigator.maxTouchPoints > 0) {
      document.body.classList.add("no-cursor");
    }

    // Lenis smooth scroll setup
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });

    // Sync Lenis with GSAP ticker
    gsap.ticker.add((time) => {
      lenis.raf(time * 1000);
    });
    gsap.ticker.lagSmoothing(0);

    // Also run standard raf loop for Lenis
    function raf(time: number) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }
    const rafId = requestAnimationFrame(raf);

    // Page load animation
    const loader = loaderRef.current;
    if (loader) {
      gsap.to(loader, {
        opacity: 0,
        duration: 1,
        delay: 0.3,
        ease: "power2.inOut",
        onComplete: () => {
          loader.style.display = "none";
        },
      });
    }

    // Refresh ScrollTrigger after mount
    const timer = setTimeout(() => {
      ScrollTrigger.refresh();
    }, 500);

    return () => {
      lenis.destroy();
      gsap.ticker.remove((time) => lenis.raf(time * 1000));
      cancelAnimationFrame(rafId);
      clearTimeout(timer);
    };
  }, []);

  return (
    <html lang="en" className={`${playfair.variable} ${inter.variable}`}>
      <head>
        <link
          rel="preload"
          as="video"
          href="/videos/brewos-hero.mp4"
          type="video/mp4"
        />
      </head>
      <body>
        {/* Page loader */}
        <div ref={loaderRef} id="page-loader">
          <span
            style={{
              fontFamily: "var(--font-display)",
              fontSize: "24px",
              color: "var(--gold)",
              letterSpacing: "0.1em",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              // Yahan se 'gap' hata diya hai
            }}
          >
            <img 
              src="/images/brewos-logo.png" 
              alt="BrewOS Logo" 
              style={{ 
                width: "120px",  // 🔴 Logo ka size aur barha diya taqay andar wala cup bara dikhe
                height: "120px", 
                objectFit: "contain",
                marginRight: "-22px" // 🔴 JADOO YE HAI: Negative margin! Ye text ko image ki khali jagah kay andar kheench layega
              }} 
            />
            BrewOS
          </span>
        </div>

        {children}
      </body>
    </html>
  );
}