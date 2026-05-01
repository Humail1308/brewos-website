"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const navLinks = ["Platform", "Pricing", "Creators", "Case Studies"];

export default function Navbar() {
  const navRef = useRef<HTMLElement>(null);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Navbar slides in on load
      gsap.from(navRef.current, {
        y: -60,
        opacity: 0,
        duration: 0.8,
        delay: 0.5,
        ease: "power3.out",
      });

      // Scroll-triggered background
      ScrollTrigger.create({
        start: "80px top",
        onEnter: () => {
          gsap.to(navRef.current, {
            backgroundColor: "rgba(10,7,5,0.8)",
            backdropFilter: "blur(20px)",
            borderBottomColor: "rgba(42,34,24,1)",
            duration: 0.4,
            ease: "power2.out",
          });
        },
        onLeaveBack: () => {
          gsap.to(navRef.current, {
            backgroundColor: "rgba(10,7,5,0)",
            backdropFilter: "blur(0px)",
            borderBottomColor: "rgba(42,34,24,0)",
            duration: 0.4,
            ease: "power2.out",
          });
        },
      });
    });

    return () => ctx.revert();
  }, []);

  return (
    <>
      <nav
        ref={navRef}
        className="fixed top-0 w-full z-50 px-8 flex items-center justify-between"
        style={{
          height: "64px",
          backgroundColor: "rgba(10,7,5,0)",
          borderBottom: "1px solid rgba(42,34,24,0)",
          transition: "background-color 0.4s, border-color 0.4s",
        }}
      >
        {/* Logo */}
        <a
          href="#"
          className="flex items-center font-semibold text-[22px]"
          style={{
            fontFamily: "var(--font-display)",
            color: "var(--gold)",
          }}
        >
          <img 
            src="/images/brewos-logo.png" 
            alt="BrewOS Logo" 
            style={{ 
              width: "60px", 
              height: "60px", 
              objectFit: "contain",
              marginRight: "-10px" // Image ki extra transparent space ko cover karne kay liye
            }} 
          />
          BrewOS
        </a>

        {/* Center nav links */}
        <div className="hidden md:flex gap-8">
          {navLinks.map((link) => (
            <a
              key={link}
              href="#"
              className="transition-colors duration-200"
              style={{
                fontFamily: "var(--font-body)",
                fontSize: "13px",
                color: "var(--muted)",
              }}
              onMouseEnter={(e) =>
                ((e.target as HTMLElement).style.color = "var(--gold2)")
              }
              onMouseLeave={(e) =>
                ((e.target as HTMLElement).style.color = "var(--muted)")
              }
            >
              {link}
            </a>
          ))}
        </div>

        {/* Right CTA */}
        <div className="flex items-center gap-4">
          <a
            href="#"
            className="hidden md:inline-flex items-center text-sm px-5 py-1.5 rounded-full transition-all duration-300"
            style={{
              border: "1px solid var(--gold)",
              color: "var(--gold)",
              fontFamily: "var(--font-body)",
            }}
            onMouseEnter={(e) => {
              const el = e.target as HTMLElement;
              el.style.backgroundColor = "var(--gold)";
              el.style.color = "#0A0705";
            }}
            onMouseLeave={(e) => {
              const el = e.target as HTMLElement;
              el.style.backgroundColor = "transparent";
              el.style.color = "var(--gold)";
            }}
          >
            Book Demo
          </a>

          {/* Hamburger */}
          <button
            className="md:hidden flex flex-col gap-1.5 p-1"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            <span
              className="block w-5 h-px transition-all duration-300"
              style={{
                background: "var(--gold)",
                transform: menuOpen ? "rotate(45deg) translate(4px, 4px)" : "",
              }}
            />
            <span
              className="block w-5 h-px transition-all duration-300"
              style={{
                background: "var(--gold)",
                opacity: menuOpen ? 0 : 1,
              }}
            />
            <span
              className="block w-5 h-px transition-all duration-300"
              style={{
                background: "var(--gold)",
                transform: menuOpen
                  ? "rotate(-45deg) translate(4px, -4px)"
                  : "",
              }}
            />
          </button>
        </div>
      </nav>

      {/* Mobile full-screen menu */}
      <div
        className="fixed inset-0 z-40 flex flex-col items-center justify-center gap-8 md:hidden transition-all duration-500"
        style={{
          background: "var(--bg)",
          opacity: menuOpen ? 1 : 0,
          pointerEvents: menuOpen ? "all" : "none",
          transform: menuOpen ? "translateY(0)" : "translateY(-100%)",
        }}
      >
        {navLinks.map((link) => (
          <a
            key={link}
            href="#"
            onClick={() => setMenuOpen(false)}
            className="text-2xl font-semibold"
            style={{
              fontFamily: "var(--font-display)",
              color: "var(--text)",
            }}
            onMouseEnter={(e) =>
              ((e.target as HTMLElement).style.color = "var(--gold)")
            }
            onMouseLeave={(e) =>
              ((e.target as HTMLElement).style.color = "var(--text)")
            }
          >
            {link}
          </a>
        ))}
        <a
          href="#"
          onClick={() => setMenuOpen(false)}
          className="mt-4 px-8 py-3 rounded-full text-sm"
          style={{
            border: "1px solid var(--gold)",
            color: "var(--gold)",
            fontFamily: "var(--font-body)",
          }}
        >
          Book Demo
        </a>
      </div>
    </>
  );
}