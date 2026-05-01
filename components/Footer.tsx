"use client";

const footerLinks = {
  Product: ["Platform", "Pricing", "How It Works", "Case Studies", "Blog"],
  Creators: [
    "Apply as Creator",
    "Browse Briefs",
    "Creator FAQ",
    "Become a Partner",
  ],
  Legal: [
    "Privacy Policy",
    "Terms of Service",
    "Refund Policy",
    "Contact",
  ],
};

const socialLinks = [
  { label: "Instagram", icon: "📷" },
  { label: "TikTok", icon: "🎵" },
  { label: "LinkedIn", icon: "💼" },
];

export default function Footer() {
  return (
    <footer
      className="px-8 pt-16 pb-8"
      style={{
        background: "var(--surface)",
        borderTop: "1px solid var(--border)",
      }}
    >
      <div className="max-w-6xl mx-auto">
        {/* Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-10 mb-12">
          {/* Brand */}
          <div>
            <div
              style={{
                fontFamily: "var(--font-display)",
                fontSize: "24px",
                color: "var(--gold)",
              }}
            >
              BrewOS
            </div>
            <p
              className="mt-2 max-w-[180px]"
              style={{
                fontFamily: "var(--font-body)",
                fontSize: "13px",
                color: "var(--muted)",
                lineHeight: "1.6",
              }}
            >
              The Operating System for Worlds&apos;s Premium Cafes.
            </p>
            {/* Socials */}
            <div className="flex gap-3 mt-4">
              {socialLinks.map((s) => (
                <a
                  key={s.label}
                  href="#"
                  title={s.label}
                  className="w-5 h-5 flex items-center justify-center text-base transition-colors duration-200"
                  style={{ color: "var(--muted)" }}
                  onMouseEnter={(e) =>
                    ((e.target as HTMLElement).style.color = "var(--gold)")
                  }
                  onMouseLeave={(e) =>
                    ((e.target as HTMLElement).style.color = "var(--muted)")
                  }
                >
                  {s.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Link columns */}
          {Object.entries(footerLinks).map(([section, links]) => (
            <div key={section}>
              <h4
                className="mb-4 uppercase tracking-widest"
                style={{
                  fontFamily: "var(--font-body)",
                  fontSize: "11px",
                  color: "rgba(200,151,58,0.6)",
                  letterSpacing: "0.15em",
                }}
              >
                {section}
              </h4>
              <ul className="flex flex-col">
                {links.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="block py-1 transition-colors duration-200"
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
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div
          className="flex flex-col sm:flex-row justify-between gap-2 pt-6"
          style={{ borderTop: "1px solid var(--border)" }}
        >
          <span
            style={{
              fontFamily: "var(--font-body)",
              fontSize: "12px",
              color: "rgba(107,99,85,0.5)",
            }}
          >
            © 2026 BrewOS - Built in Pakistan
          </span>
          <span
            style={{
              fontFamily: "var(--font-body)",
              fontSize: "12px",
              color: "rgba(107,99,85,0.5)",
            }}
          >
            Powered by BrewOS
          </span>
        </div>
      </div>
    </footer>
  );
}