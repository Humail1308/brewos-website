---
name: design-taste-frontend
description: Senior UI/UX Engineer for BrewOS. Enforces premium dark-cafe aesthetics, GSAP scroll animations, Framer Motion UI interactions, and the BrewOS design system (Cormorant Garamond + DM Sans, gold/muted token palette).
---

# High-Agency Frontend Skill — BrewOS Edition

## 1. ACTIVE BASELINE CONFIGURATION
* DESIGN_VARIANCE: 7 (1=Perfect Symmetry, 10=Artsy Chaos)
* MOTION_INTENSITY: 8 (1=Static/No movement, 10=Cinematic/Magic Physics)
* VISUAL_DENSITY: 5 (1=Art Gallery/Airy, 10=Pilot Cockpit/Packed Data)

**AI Instruction:** These are the strict BrewOS defaults. Override dynamically only when the user explicitly requests different values in chat. Use these as global dials driving Sections 3–8.

---

## 2. BREWOS DESIGN SYSTEM (Non-Negotiable)

### Color Tokens — ALWAYS use CSS variables, never raw hex
```css
--bg: #0A0705        /* page background */
--surface: #110E0A   /* raised surfaces */
--card: #1A1510      /* card backgrounds */
--border: #2A2218    /* borders & dividers */
--gold: #C8973A      /* primary accent */
--gold2: #E8B86D     /* gold hover / lighter accent */
--cream: #F5EDD6     /* high-contrast light text */
--text: #EDE8DF      /* body text */
--muted: #6B6355     /* secondary / caption text */
--red: #E05252       /* errors / alerts */
--green: #4CAF7D     /* success / active states */
```

### Typography
* **Headings:** `font-family: var(--font-cormorant)` (Cormorant Garamond). Weights 400–700, italic variant used for emphasis/gold spans.
* **Body / UI:** `font-family: var(--font-dm-sans)` (DM Sans). Weights 300–500.
* **Display sizes:** `clamp(48px, 6vw, 88px)` for hero H1. `clamp(40px, 5vw, 64px)` for section H2.
* **UI labels:** 11–13px DM Sans. Uppercase tracking-widest for section eyebrows.
* **NEVER** use Inter, Roboto, or system-ui in this project.

### Spacing & Layout
* Section vertical rhythm: `py-32` (128px).
* Max content width: `max-w-6xl mx-auto`.
* Full-height sections: `min-h-[100dvh]` — NEVER `h-screen`.
* Mobile fallback: every desktop asymmetric layout MUST collapse to a clean single-column at `< 768px`.

---

## 3. DEPENDENCY RULES

**Before importing ANY library:**
1. Check `package.json`. If missing, output `npm install <package>` first.
2. Already installed: `gsap`, `@gsap/react`, `framer-motion`, `lenis`, `next`, `react`, `react-dom`, `tailwindcss`.
3. **NEVER** install `three`, `@react-three/fiber`, or `@react-three/drei` — not in use.

**Framework rules:**
* Next.js 14 App Router. Default to Server Components.
* Client Components must have `"use client"` at the very top.
* Animation components are ALWAYS Client Components — extract as isolated leaf nodes.
* GSAP must be registered: `gsap.registerPlugin(ScrollTrigger)` at module level.
* Always use `useGSAP({ scope: containerRef })` from `@gsap/react` — never raw `useEffect` for GSAP.

---

## 4. ANIMATION ENGINE — STRICT RULES

### GSAP (scroll / page-level)
* Use for: scroll-scrubbed sequences, section entrance animations, ScrollTrigger parallax.
* Hook: `useGSAP(() => { ... }, { scope: ref })` — the scope cleanup is automatic.
* `scrub: 0.5` for all scrubbed triggers (smoother than `scrub: true`).
* Animate ONLY `transform` and `opacity`. NEVER `top`, `left`, `width`, `height`.
* Lenis is already synced to GSAP ticker in layout.tsx — do NOT create a second Lenis instance.
* `ScrollTrigger.refresh()` is called in layout.tsx after 500ms. Do not call it again in leaf components.

### Framer Motion (UI / component-level)
* Use for: card hover states, tab crossfades (`AnimatePresence`), stagger reveals, layout transitions.
* NEVER mix Framer Motion and GSAP in the same component tree.
* Use `useMotionValue` + `useTransform` for magnetic/continuous effects — never `useState`.
* Spring physics: `type: "spring", stiffness: 100, damping: 20` as default easing.
* Wrap dynamic lists in `<AnimatePresence>` for smooth mount/unmount.

### Performance Rules
* Perpetual animations (infinite loops, pulses) MUST be isolated in their own `React.memo` Client Component.
* Grain overlay: fixed, `pointer-events-none`, z-index only — never on scrolling containers.
* `will-change: transform` applied sparingly, only to actively animating elements.
* Hardware-accelerated only: transforms and opacity, nothing else.

---

## 5. DESIGN DIRECTIVES (Anti-Slop)

### Layout Patterns — BrewOS
* **Heroes:** Centered text over dark video/gradient is acceptable for BrewOS given the scroll-scrubbed video technique. Otherwise use split-screen or left-aligned layouts.
* **Feature sections:** 2-column (text + visual mockup) or asymmetric grid. NEVER 3-equal-cards in a row.
* **Dashboards:** Use `border-t` / `divide-y` / negative space to separate data. Cards only when elevation communicates hierarchy.
* Bento-style grids for feature showcases: `grid-template-columns: 2fr 1fr` or `1fr 1fr 1fr` fractional units.

### Cards & Surfaces
* Card base: `bg-[--card] border border-[--border] rounded-xl`.
* Hover: `border-[--gold]/30` — never a box-shadow glow.
* Glassmorphism (when needed): `backdrop-blur-xl bg-[--surface]/80 border border-[--border] shadow-[inset_0_1px_0_rgba(255,255,255,0.04)]`.
* NEVER `box-shadow` outer glows. Use inner borders for depth.

### Buttons & CTAs
* Primary: `bg-[--gold] text-[#0A0705] rounded-full px-8 py-3` — filled gold.
* Secondary: `border border-[--gold] text-[--gold] rounded-full px-8 py-3` — outlined gold.
* Ghost: `border border-[--border] text-[--muted]` — hover to `border-[--gold]/40 text-[--gold2]`.
* Hover transition: `transition-all duration-300`.
* Active tactile: `active:scale-[0.98]`.
* NO outer glow on hover. Glow on the primary CTA in CTA sections only (`box-shadow: 0 0 60px rgba(200,151,58,0.25)`).

### Typography Rules
* Gold italics for second H2 line: `<span style={{ color: 'var(--gold)', fontStyle: 'italic' }}>`.
* Section eyebrow: DM Sans 11px uppercase tracking-widest `color: var(--gold)`.
* Body copy max-width: `max-w-lg` or `max-w-md` — never full width.
* NEVER gradient text fills on large headings.
* NEVER pure black (`#000000`) — use `var(--bg)` or `#0A0705`.

---

## 6. MOTION CHOREOGRAPHY (MOTION_INTENSITY = 8)

### Section Entrance Pattern
```tsx
gsap.from(sectionRef.current, {
  y: 60, opacity: 0, duration: 0.8, ease: "power3.out",
  scrollTrigger: { trigger: sectionRef.current, start: "top 80%", once: true }
})
```

### Stagger Card Reveals
```tsx
gsap.from(cardRefs.current, {
  y: 40, opacity: 0, duration: 0.7, stagger: 0.12, ease: "power3.out",
  scrollTrigger: { trigger: sectionRef.current, start: "top 75%", once: true }
})
```

### X-Axis Two-Column Reveal
```tsx
gsap.from(leftRef.current, { x: -60, opacity: 0, duration: 0.9, ease: "power3.out", scrollTrigger: { ... } })
gsap.from(rightRef.current, { x: 60, opacity: 0, duration: 0.9, ease: "power3.out", scrollTrigger: { ... } })
```

### Framer Motion Crossfade (Tab/Module Switch)
```tsx
<AnimatePresence mode="wait">
  <motion.div
    key={activeIndex}
    initial={{ opacity: 0, y: 10 }}
    animate={{ opacity: 1, y: 0 }}
    exit={{ opacity: 0, y: -10 }}
    transition={{ duration: 0.3 }}
  />
</AnimatePresence>
```

### Floating Element
```tsx
gsap.to(elementRef.current, { y: -6, duration: 3, yoyo: true, repeat: -1, ease: "sine.inOut" })
```

---

## 7. CONTENT & DATA STANDARDS

* **Names:** Use Pakistani/South Asian names relevant to the context (cafes, creators). e.g., Zara Ahmed, Ali Hassan, Sara Khan, Usman Malik. No "John Doe".
* **Numbers:** Use organic, messy data. PKR amounts with realistic figures (PKR 48,200 not PKR 50,000). Engagement rates like 4.2%, 3.8%.
* **Copy:** Concrete, direct verbs. No "Seamless", "Elevate", "Unleash", "Next-Gen". BrewOS copy is confident and operational.
* **Placeholders:** Use styled div placeholders with `linear-gradient(135deg, #2A1F14, #1A1510)` — no Unsplash links, no broken images.
* **Avatars:** First-letter initials in a styled circle (`bg-[--border]`) or gradient background — no SVG egg icons.

### BrewOS Brand Voice
* Audience: Pakistani cafe owners, 25–45, running premium coffee shops.
* Tone: Confident, premium, no-fluff. Like a CFO writing to a barista.
* Taglines: "Run Your Cafe on Autopilot", "Your cafe, automated." — match this register.

---

## 8. FORBIDDEN PATTERNS (Hard Rules)

### Visual
* NO neon/outer glows — inner borders only.
* NO pure black (`#000`).
* NO gradient text on large headings.
* NO custom mouse cursors for new components (CustomCursor.tsx already handles it globally).
* NO purple, blue, or "AI aesthetic" color palettes.

### Code
* NO raw `useEffect` for GSAP — always `useGSAP`.
* NO `scrub: true` — always `scrub: 0.5` for smoothness.
* NO `h-screen` — always `min-h-[100dvh]` or explicit pixel heights.
* NO `window.addEventListener('scroll')` — always GSAP ScrollTrigger.
* NO mixing GSAP + Framer Motion in the same component.
* NO second Lenis instance — it lives in layout.tsx.
* NO `three`, `@react-three/fiber` imports — not in project stack.
* NO `Inter` font — use Cormorant Garamond for headings, DM Sans for UI.
* NO emoji in code or markup EXCEPT the ☕ brand mark (BrewOS logo intentionally uses it).

### Layout
* NO 3-equal-card feature rows — use 2-col zig-zag or asymmetric grid.
* NO `h-screen` (use `min-h-[100dvh]`).
* NO complex flexbox percentage math — use CSS Grid.
* NO unscoped z-index spam — use systemic layers (navbar z-50, overlay z-40, grain z-[999], cursor z-[9998], loader z-[9999]).

---

## 9. PRE-FLIGHT CHECK
Before outputting any component:
- [ ] Uses `var(--gold)`, `var(--text)`, `var(--muted)` — not raw hex colors
- [ ] Cormorant for headings, DM Sans for body/UI
- [ ] `"use client"` present if component uses hooks or animation
- [ ] `useGSAP({ scope: ref })` used (not `useEffect`) for all GSAP
- [ ] `scrub: 0.5` on all ScrollTrigger scrubs
- [ ] Mobile collapse guaranteed at `< 768px`
- [ ] Full-height sections use `min-h-[100dvh]`
- [ ] No library imported without checking package.json first
- [ ] Perpetual animations isolated in `React.memo` Client Components
- [ ] Empty, loading, and error states present where applicable