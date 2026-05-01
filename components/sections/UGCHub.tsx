"use client";

import { useEffect, useRef } from "react";
import RevealText from "@/components/ui/RevealText";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const steps = [
  {
    num: "01",
    title: "Write a Brief",
    desc: "Describe what you need, set your budget and vibe",
  },
  {
    num: "02",
    title: "AI Matches Creators",
    desc: "Browse verified food and lifestyle creators",
  },
  {
    num: "03",
    title: "Creator Shoots & Delivers",
    desc: "Receive content before you pay",
  },
  {
    num: "04",
    title: "Approve & Release Payment",
    desc: "Escrow auto-releases on approval",
  },
];

const creators = [
  { name: "Zara Ahmed", handle: "@zaracreates", platform: "IG", eng: "4.2%" },
  { name: "Ali Hassan", handle: "@alicoffee", platform: "TT", eng: "3.8%" },
  { name: "Sara Khan", handle: "@saraeats", platform: "YT", eng: "5.1%" },
  { name: "Usman Malik", handle: "@usmanvibes", platform: "IG", eng: "6.3%" },
];

export default function UGCHub() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const leftRef = useRef<HTMLDivElement>(null);
  const rightRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(leftRef.current, {
        x: -60,
        opacity: 0,
        duration: 0.9,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 75%",
          once: true,
        },
      });
      gsap.from(rightRef.current, {
        x: 60,
        opacity: 0,
        duration: 0.9,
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
      className="py-32 px-6"
      style={{ background: "#0E0B07" }}
    >
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <div
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs mb-6"
            style={{
              border: "1px solid rgba(200,151,58,0.4)",
              background: "rgba(200,151,58,0.08)",
              fontFamily: "var(--font-body)",
              color: "var(--gold)",
              letterSpacing: "0.1em",
            }}
          >
            Only on BrewOS
          </div>
          <RevealText delay={0}>
            <h2
              style={{
                fontFamily: "var(--font-display)",
                fontSize: "clamp(40px, 5vw, 64px)",
                lineHeight: "1.1",
              }}
            >
              <span style={{ color: "var(--text)" }}>World&apos;s First</span>
              <br />
              <span style={{ color: "var(--gold)", fontStyle: "italic" }}>
                Cafe × Creator Marketplace
              </span>
            </h2>
          </RevealText>
          <p
            className="mt-4 max-w-lg mx-auto"
            style={{
              fontFamily: "var(--font-body)",
              fontSize: "16px",
              color: "var(--muted)",
              lineHeight: "1.7",
            }}
          >
            Coffee shops meet verified content creators. Write a brief, receive
            content, pay through escrow.
          </p>
        </div>

        {/* Two columns */}
        <div className="flex flex-col md:flex-row gap-16">
          {/* LEFT — Steps */}
          <div ref={leftRef} className="flex-1">
            <div className="relative">
              {/* Vertical connecting line */}
              <div
                className="absolute left-3 top-6 bottom-6 hidden md:block"
                style={{ width: "1px", background: "var(--border)" }}
              />

              <div className="flex flex-col gap-8">
                {steps.map((step, i) => (
                  <div key={i} className="flex gap-4">
                    <div
                      className="w-6 h-6 rounded-full flex items-center justify-center shrink-0 z-10"
                      style={{
                        border: "1px solid var(--gold)",
                        fontSize: "11px",
                        fontFamily: "var(--font-body)",
                        color: "var(--gold)",
                        background: "#0E0B07",
                      }}
                    >
                      {i + 1}
                    </div>
                    <div>
                      <h4
                        className="font-semibold mb-1"
                        style={{
                          fontFamily: "var(--font-body)",
                          fontSize: "14px",
                          color: "var(--text)",
                        }}
                      >
                        {step.title}
                      </h4>
                      <p
                        style={{
                          fontFamily: "var(--font-body)",
                          fontSize: "12px",
                          color: "var(--muted)",
                          lineHeight: "1.6",
                        }}
                      >
                        {step.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* RIGHT — Creator cards */}
          <div ref={rightRef} className="flex-1">
            <div className="grid grid-cols-2 gap-3">
              {creators.map((c) => (
                <div
                  key={c.name}
                  className="rounded-2xl overflow-hidden transition-colors duration-200"
                  style={{
                    background: "var(--card)",
                    border: "1px solid var(--border)",
                  }}
                  onMouseEnter={(e) =>
                    ((e.currentTarget as HTMLElement).style.borderColor =
                      "rgba(200,151,58,0.3)")
                  }
                  onMouseLeave={(e) =>
                    ((e.currentTarget as HTMLElement).style.borderColor =
                      "var(--border)")
                  }
                >
                  {/* Gradient header */}
                  <div
                    className="flex items-center justify-center"
                    style={{
                      height: "100px",
                      background:
                        "linear-gradient(135deg,#2A1F14,#1A1510)",
                    }}
                  >
                    <div
                      className="w-12 h-12 rounded-full flex items-center justify-center"
                      style={{
                        background: "var(--border)",
                        fontSize: "24px",
                      }}
                    >
                      {c.name[0]}
                    </div>
                  </div>

                  {/* Info */}
                  <div className="p-4">
                    <p
                      className="font-semibold"
                      style={{
                        fontFamily: "var(--font-body)",
                        fontSize: "13px",
                        color: "var(--text)",
                      }}
                    >
                      {c.name}
                    </p>
                    <p
                      className="text-xs mt-0.5"
                      style={{
                        fontFamily: "var(--font-body)",
                        color: "var(--muted)",
                      }}
                    >
                      {c.handle}
                    </p>
                    <div className="flex gap-1.5 mt-2">
                      <span
                        className="text-xs px-2 py-0.5 rounded"
                        style={{
                          background: "var(--border)",
                          color: "var(--muted)",
                          fontFamily: "var(--font-body)",
                        }}
                      >
                        {c.platform}
                      </span>
                      <span
                        className="text-xs px-2 py-0.5 rounded"
                        style={{
                          background: "rgba(76,175,125,0.15)",
                          color: "var(--green)",
                          fontFamily: "var(--font-body)",
                        }}
                      >
                        {c.eng} eng
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* CTAs */}
        <div className="flex flex-wrap gap-4 justify-center mt-12">
          <a
            href="#"
            className="px-8 py-3 rounded-full text-sm transition-all duration-300"
            style={{
              border: "1px solid var(--gold)",
              color: "var(--gold)",
              fontFamily: "var(--font-body)",
            }}
            onMouseEnter={(e) => {
              const el = e.target as HTMLElement;
              el.style.background = "rgba(200,151,58,0.1)";
            }}
            onMouseLeave={(e) => {
              const el = e.target as HTMLElement;
              el.style.background = "transparent";
            }}
          >
            Apply as Creator
          </a>
          <a
            href="#"
            className="px-8 py-3 rounded-full text-sm font-medium transition-all duration-300"
            style={{
              background: "var(--gold)",
              color: "#0A0705",
              fontFamily: "var(--font-body)",
            }}
            onMouseEnter={(e) =>
              ((e.target as HTMLElement).style.background = "var(--gold2)")
            }
            onMouseLeave={(e) =>
              ((e.target as HTMLElement).style.background = "var(--gold)")
            }
          >
            Find Creators for My Cafe →
          </a>
        </div>
      </div>
    </section>
  );
}