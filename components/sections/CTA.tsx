"use client";

import { useEffect, useRef } from "react";
import RevealText from "@/components/ui/RevealText";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function CTA() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!headingRef.current) return;

    // Split heading into words and animate
    const words = headingRef.current.innerHTML.split(/(<[^>]+>.*?<\/[^>]+>|\s+)/g).filter(Boolean);
    // Use a simpler approach: split text nodes into word spans
    const ctx = gsap.context(() => {
      gsap.from(headingRef.current, {
        y: 40,
        opacity: 0,
        duration: 0.9,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 75%",
          once: true,
        },
      });

      gsap.from(contentRef.current, {
        y: 30,
        opacity: 0,
        duration: 0.8,
        delay: 0.2,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 75%",
          once: true,
        },
      });
    });

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="py-40 px-6 relative overflow-hidden"
      style={{ background: "var(--bg)" }}
    >
      {/* Background radial glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 50% 60% at 50% 50%, rgba(200,151,58,0.06) 0%, transparent 70%)",
        }}
      />

      <div className="relative z-10 max-w-3xl mx-auto text-center">
        <RevealText delay={0}>
          <h2
            ref={headingRef}
            className="leading-none"
            style={{
              fontFamily: "var(--font-display)",
              fontSize: "clamp(52px, 7vw, 88px)",
              color: "var(--text)",
            }}
          >
            Your cafe,
          </h2>
        </RevealText>
        <RevealText delay={120}>
          <h2
            className="leading-none"
            style={{
              fontFamily: "var(--font-display)",
              fontSize: "clamp(52px, 7vw, 88px)",
              color: "var(--gold)",
              fontStyle: "italic",
            }}
          >
            automated.
          </h2>
        </RevealText>

        <div ref={contentRef}>
          <p
            className="max-w-sm mx-auto mt-4"
            style={{
              fontFamily: "var(--font-body)",
              fontSize: "16px",
              color: "var(--muted)",
              lineHeight: "1.7",
            }}
          >
            Join Worlds&apos;s top cafe owners running on BrewOS.
          </p>

          <div className="flex flex-wrap gap-4 justify-center mt-10">
            <a
              href="#"
              className="px-10 py-4 rounded-full text-base font-medium transition-all duration-300"
              style={{
                background: "var(--gold)",
                color: "#0A0705",
                fontFamily: "var(--font-body)",
                boxShadow: "0 0 60px rgba(200,151,58,0.25)",
              }}
              onMouseEnter={(e) => {
                const el = e.target as HTMLElement;
                el.style.boxShadow = "0 0 80px rgba(200,151,58,0.4)";
                el.style.background = "var(--gold2)";
              }}
              onMouseLeave={(e) => {
                const el = e.target as HTMLElement;
                el.style.boxShadow = "0 0 60px rgba(200,151,58,0.25)";
                el.style.background = "var(--gold)";
              }}
            >
              Book Free Demo. No Commitment
            </a>
            <a
              href="#"
              className="px-8 py-4 rounded-full transition-all duration-300"
              style={{
                border: "1px solid var(--border)",
                color: "var(--muted)",
                fontFamily: "var(--font-body)",
                fontSize: "14px",
              }}
              onMouseEnter={(e) => {
                const el = e.target as HTMLElement;
                el.style.borderColor = "rgba(200,151,58,0.4)";
                el.style.color = "var(--gold2)";
              }}
              onMouseLeave={(e) => {
                const el = e.target as HTMLElement;
                el.style.borderColor = "var(--border)";
                el.style.color = "var(--muted)";
              }}
            >
              WhatsApp Us
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}