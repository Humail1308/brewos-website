"use client";

import { useRef, useState } from "react";
import RevealText from "@/components/ui/RevealText";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion, AnimatePresence } from "framer-motion";
import { RotateCw, LayoutGrid, X } from "lucide-react";
import Spline from "@splinetool/react-spline";

gsap.registerPlugin(ScrollTrigger);

const check = (
  <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
    <circle cx="7" cy="7" r="7" fill="rgba(200,151,58,0.15)" />
    <path d="M4 7l2 2 4-4" stroke="#C8973A" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const plans = [
  {
    id: "starter",
    name: "Starter",
    desc: "Single location, getting started",
    price: "PKR 50,000",
    monthly: "+ PKR 5,000 / month",
    features: ["Daily Sales Report", "Inventory Alerts", "Staff Attendance Tracker", "Google Sheets Dashboard", "WhatsApp Support 24hr"],
    cta: "Get Started",
    highlighted: false,
    enterprise: false,
  },
  {
    id: "growth",
    name: "Growth",
    desc: "Ready to scale your customer base",
    price: "PKR 100,000",
    monthly: "+ PKR 10,000 / month",
    features: ["Everything in Starter", "Unified Order Management", "Staff Shift Scheduling", "Customer Loyalty System", "Instagram Auto-Reply", "Multi-Channel Analytics", "Priority Support", "UGC Creator Hub"],
    ugcBadge: true,
    cta: "Get Started",
    highlighted: true,
    enterprise: false,
  },
  {
    id: "premium",
    name: "Premium",
    desc: "Full operational control, single or multi-branch",
    price: "PKR 200,000",
    monthly: "+ PKR 20,000 / month",
    features: ["Everything in Growth", "Multi-Branch Dashboard", "Instagram DM Auto-Responder", "Unlimited UGC Creator Briefs", "VIP Customer Segmentation", "AI Revenue Forecasting", "Custom Integrations", "Dedicated Account Manager"],
    cta: "Get Started",
    highlighted: false,
    enterprise: false,
  },
  {
    id: "enterprise",
    name: "Enterprise",
    desc: "Cafe chains and restaurant groups",
    price: "Custom Quote",
    monthly: "Scope-based pricing. Dedicated account manager included.",
    features: [],
    cta: "Talk to Us →",
    highlighted: false,
    enterprise: true,
  },
];

export default function Pricing() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [currentIndex, setCurrentIndex] = useState(1); // Default Growth
  const [isExpanded, setIsExpanded] = useState(false); // Nayi state expand karne ke liye

  const handleNextPlan = () => {
    setCurrentIndex((prev) => (prev + 1) % plans.length);
  };

  const handleCardClick = (i: number) => {
    if (!isExpanded) {
      setCurrentIndex(i);
    }
  };

  // Helper function for 3D Carousel positions (Jab collapse ho)
  const getPosition = (index: number) => {
    return (index - currentIndex + plans.length) % plans.length;
  };

  return (
    <section
      id="pricing"
      ref={sectionRef}
      style={{
        background: '#0A0705',
        padding: '120px 24px',
        overflow: 'hidden',
        position: 'relative'
      }}
    >
      <div style={{ maxWidth: 1400, margin: '0 auto' }}>

        {/* HEADER */}
        <div style={{
          textAlign: 'center',
          marginBottom: 80,
          position: 'relative',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center'
        }}>

          {/* Text + Cup layered together */}
          <div style={{ position: 'relative', display: 'inline-block' }}>
            {/* Background Cup (Fade out jab expand ho jaye taake clear nazar aaye) */}
            <motion.div 
              style={{
                position: 'absolute',
                width: 1400,
                height: 1300,
                top: '-630px',
                left: '-720px',
                zIndex: 1,
                pointerEvents: 'auto'
              }}
            >
              <Spline scene="https://prod.spline.design/EkHbt5-nDjQk7yM0/scene.splinecode" />
            </motion.div>

            {/* Text — on top of cup */}
            <div style={{ position: 'relative', zIndex: 2 }}>
              <RevealText delay={0}>
                <h2 style={{
                  fontFamily: 'var(--font-display), serif',
                  fontSize: 'clamp(40px, 5vw, 72px)',
                  fontWeight: 400,
                  color: '#EDE8DF',
                  margin: 0,
                  lineHeight: 1.1
                }}>
                  Simple Pricing.
                </h2>
              </RevealText>
              <RevealText delay={100}>
                <h2 style={{
                  fontFamily: 'var(--font-display), serif',
                  fontSize: 'clamp(40px, 5vw, 72px)',
                  fontWeight: 400,
                  fontStyle: 'italic',
                  color: '#C8973A',
                  margin: 0,
                  lineHeight: 1.1
                }}>
                  No Surprises.
                </h2>
              </RevealText>
            </div>
          </div>

          <p style={{ fontFamily: 'var(--font-body), sans-serif', fontSize: 14, color: '#6B6355', margin: '16px 0 0' }}>
            One-time setup fee + small monthly retainer. Cancel anytime with 30 days notice.
          </p>
        </div>

        {/* MAIN LAYOUT (Carousel vs Expanded Grid) */}
        <div style={{
          display: 'flex',
          justifyContent: isExpanded ? 'flex-start' : 'center',
          alignItems: 'center',
          gap: isExpanded ? '40px' : '0px',
          transition: 'all 0.8s cubic-bezier(0.25, 1, 0.5, 1)'
        }}>
          
          {/* LEFT SIDE — 3D Carousel (When Collapsed) / Featured Card (When Expanded) */}
          <div style={{
            width: isExpanded ? '350px' : '100%',
            height: 680,
            position: 'relative',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            perspective: '1200px',
            flexShrink: 0,
            transition: 'width 0.8s ease'
          }}>
            <div style={{
              position: 'relative',
              width: 340,
              height: 560,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}>
              <AnimatePresence initial={false}>
                {plans.map((plan, i) => {
                  const pos = getPosition(i);
                  
                  // Animation variables
                  let x = 0, z = 0, rotateY = 0, scale = 1, opacity = 1, zIndex = 10, filter = "blur(0px)", display = "flex";

                  if (!isExpanded) {
                    // 3D Carousel Logic (Normal)
                    if (pos === 0) { x=0; z=0; rotateY=0; scale=1; opacity=1; zIndex=30; }
                    else if (pos === 1) { x=180; z=-120; rotateY=-20; scale=0.85; opacity=0.4; zIndex=20; filter="blur(2px)"; }
                    else if (pos === 2) { x=0; z=-250; rotateY=0; scale=0.7; opacity=0; zIndex=10; }
                    else if (pos === 3) { x=-180; z=-120; rotateY=20; scale=0.85; opacity=0.4; zIndex=20; filter="blur(2px)"; }
                  } else {
                    // Expanded Grid Logic
                    if (i === currentIndex) {
                      // Featured Card (Left par lock ho jaye)
                      x = 0; z = 0; rotateY = 0; scale = 1; opacity = 1; zIndex = 30; filter = "none";
                    } else {
                      // Baki cards yahan se hide ho jayenge (Wo list mein niche map honge)
                      opacity = 0; scale = 0.5; zIndex = 0; display = "none";
                    }
                  }

                  return (
                    <motion.div
                      key={`carousel-${plan.name}`}
                      onClick={() => handleCardClick(i)}
                      animate={{ x, z, rotateY, scale, opacity, zIndex, filter }}
                      transition={{ duration: 0.8, ease: [0.25, 1, 0.5, 1] }}
                      style={{
                        position: 'absolute',
                        display: display,
                        width: 340,
                        height: 560,
                        borderRadius: 20,
                        padding: 32,
                        flexDirection: 'column',
                        cursor: isExpanded ? 'default' : 'pointer',
                        background: plan.highlighted ? '#1A1208' : plan.enterprise ? 'rgba(10,7,5,0.8)' : '#141410',
                        border: plan.highlighted ? '1px solid #C8973A' : '1px solid rgba(255,255,255,0.05)',
                        boxShadow: plan.highlighted ? '0 0 40px rgba(200,151,58,0.1)' : 'none'
                      }}
                    >
                      {/* Card Content (Same as before) */}
                      {plan.highlighted && (
                        <div style={{ position: 'absolute', top: -12, left: '50%', transform: 'translateX(-50%)', background: '#C8973A', color: '#0A0705', fontSize: 9, fontFamily: 'var(--font-body), sans-serif', fontWeight: 700, padding: '4px 14px', borderRadius: 100, letterSpacing: '0.1em', textTransform: 'uppercase' }}>
                          Most Popular
                        </div>
                      )}
                      <h3 style={{ fontFamily: 'var(--font-display), serif', fontSize: 28, fontWeight: 400, color: '#EDE8DF', margin: '0 0 6px' }}>{plan.name}</h3>
                      <p style={{ fontFamily: 'var(--font-body), sans-serif', fontSize: 11, color: '#6B6355', margin: '0 0 20px' }}>{plan.desc}</p>
                      <div style={{ marginBottom: 20 }}>
                        <div style={{ fontFamily: 'var(--font-display), serif', fontSize: 36, color: '#C8973A', fontWeight: 400 }}>{plan.price}</div>
                        <p style={{ fontFamily: 'var(--font-body), sans-serif', fontSize: 10, color: '#6B6355', marginTop: 4, letterSpacing: '0.08em', textTransform: 'uppercase' }}>{plan.monthly}</p>
                      </div>
                      <ul style={{ display: 'flex', flexDirection: 'column', gap: 10, flex: 1, overflow: 'hidden', margin: 0, padding: 0, listStyle: 'none' }}>
                        {plan.features.map((f) => (
                          <li key={f} style={{ display: 'flex', alignItems: 'flex-start', gap: 8, fontFamily: 'var(--font-body), sans-serif', fontSize: 11, color: '#9A9080', lineHeight: 1.4 }}>
                            <span style={{ flexShrink: 0, marginTop: 1 }}>{check}</span>{f}
                          </li>
                        ))}
                      </ul>
                      <button style={{ marginTop: 20, padding: '12px 0', borderRadius: 100, fontSize: 12, fontFamily: 'var(--font-body), sans-serif', fontWeight: 600, letterSpacing: '0.04em', cursor: 'pointer', transition: 'all 0.3s ease', background: plan.highlighted ? '#C8973A' : 'transparent', color: plan.highlighted ? '#0A0705' : '#C8973A', border: plan.highlighted ? 'none' : '1px solid #C8973A' }}>
                        {plan.cta}
                      </button>
                    </motion.div>
                  );
                })}
              </AnimatePresence>
            </div>

            {/* Twist & Expand Buttons */}
            <div style={{ display: 'flex', justifyContent: 'center', marginTop: 32, gap: 16 }}>
              {!isExpanded && (
                <button
                  onClick={handleNextPlan}
                  style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '12px 28px', borderRadius: 100, border: '1px solid rgba(200,151,58,0.4)', background: 'transparent', color: '#C8973A', fontFamily: 'var(--font-body), sans-serif', fontSize: 11, fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', cursor: 'pointer', zIndex: 50 }}
                >
                  <RotateCw size={14} /> Twist Console
                </button>
              )}
              
              <button
                onClick={() => setIsExpanded(!isExpanded)}
                style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '12px 28px', borderRadius: 100, border: isExpanded ? '1px solid #444' : '1px solid #C8973A', background: isExpanded ? '#222' : '#C8973A', color: isExpanded ? '#fff' : '#0A0705', fontFamily: 'var(--font-body), sans-serif', fontSize: 11, fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', cursor: 'pointer', zIndex: 50, transition: 'all 0.3s' }}
              >
                {isExpanded ? <><X size={14} /> Close View</> : <><LayoutGrid size={14} /> Compare All Plans</>}
              </button>
            </div>
          </div>

          {/* RIGHT SIDE — Expanded Grid List (Jo compare button dabane par slide ho kar aaye) */}
          <AnimatePresence>
            {isExpanded && (
              <motion.div
                initial={{ opacity: 0, x: 100 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 100, display: 'none' }}
                transition={{ duration: 0.8, ease: [0.25, 1, 0.5, 1], staggerChildren: 0.1 }}
                style={{ display: 'flex', gap: 24, overflowX: 'auto', paddingBottom: 20, width: '100%', alignItems: 'center' }}
              >
                {plans.map((plan, i) => {
                  if (i === currentIndex) return null; // Featured card left par hai toh yahan nahi dikhayenge

                  return (
                    <motion.div
                      key={`grid-${plan.name}`}
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.9 }}
                      transition={{ duration: 0.5, delay: i * 0.1 }}
                      style={{
                        minWidth: 320, height: 520, borderRadius: 20, padding: 32, display: 'flex', flexDirection: 'column', flexShrink: 0,
                        background: plan.enterprise ? 'rgba(10,7,5,0.8)' : '#141410',
                        border: '1px solid rgba(255,255,255,0.05)'
                      }}
                    >
                      <h3 style={{ fontFamily: 'var(--font-display), serif', fontSize: 24, fontWeight: 400, color: '#EDE8DF', margin: '0 0 6px' }}>{plan.name}</h3>
                      <p style={{ fontFamily: 'var(--font-body), sans-serif', fontSize: 11, color: '#6B6355', margin: '0 0 20px' }}>{plan.desc}</p>
                      <div style={{ marginBottom: 20 }}>
                        <div style={{ fontFamily: 'var(--font-display), serif', fontSize: 32, color: '#C8973A', fontWeight: 400 }}>{plan.price}</div>
                        <p style={{ fontFamily: 'var(--font-body), sans-serif', fontSize: 10, color: '#6B6355', marginTop: 4, letterSpacing: '0.08em', textTransform: 'uppercase' }}>{plan.monthly}</p>
                      </div>
                      <ul style={{ display: 'flex', flexDirection: 'column', gap: 10, flex: 1, overflow: 'hidden', margin: 0, padding: 0, listStyle: 'none' }}>
                        {plan.features.map((f) => (
                          <li key={f} style={{ display: 'flex', alignItems: 'flex-start', gap: 8, fontFamily: 'var(--font-body), sans-serif', fontSize: 11, color: '#9A9080', lineHeight: 1.4 }}>
                            <span style={{ flexShrink: 0, marginTop: 1 }}>{check}</span>{f}
                          </li>
                        ))}
                      </ul>
                      <button style={{ marginTop: 20, padding: '12px 0', borderRadius: 100, fontSize: 12, fontFamily: 'var(--font-body), sans-serif', fontWeight: 600, letterSpacing: '0.04em', cursor: 'pointer', background: 'transparent', color: '#C8973A', border: '1px solid #C8973A' }}>
                        {plan.cta}
                      </button>
                    </motion.div>
                  );
                })}
              </motion.div>
            )}
          </AnimatePresence>

        </div>

        {/* Annual Banner */}
        <div style={{ marginTop: 60, padding: '20px 32px', borderRadius: 16, textAlign: 'center', background: 'rgba(200,151,58,0.05)', border: '1px solid rgba(200,151,58,0.15)', maxWidth: 700, margin: '60px auto 0' }}>
          <p style={{ fontFamily: 'var(--font-display), serif', fontSize: 15, fontStyle: 'italic', color: '#E8B86D', margin: 0 }}>
            Annual Plan — Pay 10 months, get 12. Save 2 months completely free.
          </p>
        </div>

      </div>
    </section>
  );
}