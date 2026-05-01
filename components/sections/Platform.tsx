"use client";

import { useEffect, useRef, useState } from "react";
import RevealText from "@/components/ui/RevealText";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { AnimatePresence, motion } from "framer-motion";
import dynamic from "next/dynamic";

// Spline Dynamic Import
const Spline = dynamic(() => import("@splinetool/react-spline"), {
  ssr: false,
  loading: () => <div className="w-full h-full bg-transparent animate-pulse" />,
});

gsap.registerPlugin(ScrollTrigger);

// --- PREVIEW COMPONENTS (KEEPING ALL YOUR ORIGINAL LOGIC) ---

function OrdersPreview() {
  const orders = [
    { id: "#1042", item: "Cold Brew + Croissant", status: "Ready", time: "2m" },
    { id: "#1041", item: "Flat White × 2", status: "Preparing", time: "5m" },
    { id: "#1040", item: "Iced Matcha Latte", status: "Confirmed", time: "8m" },
    { id: "#1039", item: "Espresso + Muffin", status: "Ready", time: "1m" },
  ];
  const statusColor: Record<string, string> = {
    Ready: "var(--green)",
    Preparing: "var(--gold)",
    Confirmed: "var(--muted)",
  };
  return (
    <div className="flex flex-col gap-2">
      {orders.map((o) => (
        <div
          key={o.id}
          className="flex items-center justify-between rounded-lg px-3 py-2"
          style={{ background: "var(--card)", border: "1px solid var(--border)" }}
        >
          <div>
            <span className="text-xs font-semibold" style={{ color: "var(--gold)", fontFamily: "var(--font-body)" }}>
              {o.id}
            </span>
            <p className="text-xs mt-0.5" style={{ color: "var(--text)", fontFamily: "var(--font-body)" }}>
              {o.item}
            </p>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-xs" style={{ color: "var(--muted)", fontFamily: "var(--font-body)" }}>
              {o.time} ago
            </span>
            <span
              className="text-xs px-2 py-0.5 rounded-full"
              style={{
                background: `${statusColor[o.status]}20`,
                color: statusColor[o.status],
                fontFamily: "var(--font-body)",
              }}
            >
              {o.status}
            </span>
          </div>
        </div>
      ))}
    </div>
  );
}

function InventoryPreview() {
  const items = [
    { name: "Arabica Beans", pct: 72, unit: "3.6kg left" },
    { name: "Oat Milk", pct: 45, unit: "9 cartons" },
    { name: "Matcha Powder", pct: 18, unit: "180g left" },
    { name: "Croissants", pct: 60, unit: "18 pieces" },
    { name: "Paper Cups", pct: 85, unit: "340 units" },
  ];
  return (
    <div className="flex flex-col gap-3">
      {items.map((item) => (
        <div key={item.name}>
          <div className="flex justify-between mb-1">
            <span className="text-xs" style={{ color: "var(--text)", fontFamily: "var(--font-body)" }}>
              {item.name}
            </span>
            <span className="text-xs" style={{ color: "var(--muted)", fontFamily: "var(--font-body)" }}>
              {item.unit}
            </span>
          </div>
          <div className="w-full rounded-full" style={{ height: "4px", background: "var(--border)" }}>
            <div
              className="h-full rounded-full"
              style={{
                width: `${item.pct}%`,
                background:
                  item.pct > 60
                    ? "var(--green)"
                    : item.pct > 20
                    ? "var(--gold)"
                    : "var(--red)",
              }}
            />
          </div>
        </div>
      ))}
    </div>
  );
}

function StaffPreview() {
  const staff = [
    { name: "Ali K.", shifts: [1, 1, 0, 1, 1, 0, 1] },
    { name: "Sara M.", shifts: [0, 1, 1, 1, 0, 1, 1] },
    { name: "Hamza R.", shifts: [1, 0, 1, 0, 1, 1, 0] },
    { name: "Zara A.", shifts: [1, 1, 1, 0, 0, 1, 1] },
  ];
  const days = ["M", "T", "W", "T", "F", "S", "S"];
  return (
    <div className="flex flex-col gap-2">
      <div className="flex gap-1 pl-16 mb-1">
        {days.map((d, i) => (
          <div key={i} className="flex-1 text-center text-xs" style={{ color: "var(--muted)", fontFamily: "var(--font-body)" }}>
            {d}
          </div>
        ))}
      </div>
      {staff.map((s) => (
        <div key={s.name} className="flex items-center gap-1">
          <span className="w-14 text-xs shrink-0" style={{ color: "var(--text)", fontFamily: "var(--font-body)" }}>
            {s.name}
          </span>
          {s.shifts.map((on, i) => (
            <div
              key={i}
              className="flex-1 rounded"
              style={{
                height: "20px",
                background: on ? "rgba(200,151,58,0.3)" : "var(--border)",
                border: on ? "1px solid rgba(200,151,58,0.5)" : "none",
              }}
            />
          ))}
        </div>
      ))}
    </div>
  );
}

function UGCPreview() {
  const creators = [
    { name: "Zara Ahmed", handle: "@zaracreates", eng: "4.2%", platform: "IG" },
    { name: "Ali Hassan", handle: "@alicoffee", eng: "3.8%", platform: "TT" },
    { name: "Sara Khan", handle: "@saraeats", eng: "5.1%", platform: "YT" },
    { name: "Usman Malik", handle: "@usmanvibes", eng: "6.3%", platform: "IG" },
  ];
  return (
    <div>
      <div
        className="text-center mb-3 py-1 rounded-lg text-xs italic"
        style={{
          background: "rgba(200,151,58,0.08)",
          color: "var(--gold)",
          fontFamily: "var(--font-display)",
          fontSize: "13px",
          border: "1px solid rgba(200,151,58,0.2)",
        }}
      >
        World&apos;s First Cafe-Creator Marketplace
      </div>
      <div className="grid grid-cols-2 gap-2">
        {creators.map((c) => (
          <div key={c.name} className="rounded-xl overflow-hidden" style={{ border: "1px solid var(--border)" }}>
            <div className="h-10" style={{ background: "linear-gradient(135deg,#2A1F14,#1A1510)" }}>
              <span className="flex items-center justify-center h-full text-lg">📸</span>
            </div>
            <div className="p-2">
              <p className="text-xs font-semibold" style={{ color: "var(--text)", fontFamily: "var(--font-body)" }}>{c.name}</p>
              <p className="text-xs" style={{ color: "var(--muted)", fontFamily: "var(--font-body)" }}>{c.handle}</p>
              <div className="flex gap-1 mt-1">
                <span className="text-xs px-1.5 py-0.5 rounded" style={{ background: "var(--border)", color: "var(--muted)", fontFamily: "var(--font-body)" }}>
                  {c.platform}
                </span>
                <span className="text-xs px-1.5 py-0.5 rounded" style={{ background: "rgba(76,175,125,0.15)", color: "var(--green)", fontFamily: "var(--font-body)" }}>
                  {c.eng} eng
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function AnalyticsPreview() {
  const points = [40, 55, 45, 70, 65, 80, 72, 90, 85, 95];
  const max = Math.max(...points);
  return (
    <div className="flex flex-col gap-4">
      <div>
        <p className="text-xs mb-2" style={{ color: "var(--muted)", fontFamily: "var(--font-body)" }}>Revenue — Last 10 days</p>
        <svg viewBox={`0 0 200 60`} className="w-full">
          <defs>
            <linearGradient id="chartGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="var(--gold)" stopOpacity="0.3" />
              <stop offset="100%" stopColor="var(--gold)" stopOpacity="0" />
            </linearGradient>
          </defs>
          <polyline
            points={points.map((p, i) => `${(i / (points.length - 1)) * 200},${60 - (p / max) * 55}`).join(" ")}
            fill="none"
            stroke="var(--gold)"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>
      <div className="rounded-xl p-3" style={{ background: "#075E54", border: "1px solid #128C7E" }}>
        <p className="text-xs font-semibold mb-1" style={{ color: "#25D366", fontFamily: "var(--font-body)" }}>📊 Daily Report — BrewOS</p>
        <p className="text-xs leading-relaxed" style={{ color: "rgba(255,255,255,0.8)", fontFamily: "var(--font-body)" }}>
          Revenue: PKR 48,200 ✅<br />Orders: 142 | Avg: PKR 339<br />Top Item: Cold Brew (34 sold)
        </p>
      </div>
    </div>
  );
}

function AIPreview() {
  const agents = [
    { name: "Inventory Monitor", status: "Active" },
    { name: "Instagram Responder", status: "Active" },
    { name: "Daily Report Bot", status: "Active" },
    { name: "Low Stock Alert", status: "Active" },
    { name: "Shift Reminder", status: "Active" },
    { name: "Creator Matchmaker", status: "Active" },
    { name: "Loyalty Tracker", status: "Active" },
    { name: "Revenue Forecaster", status: "Active" },
  ];
  return (
    <div className="flex flex-col gap-2">
      {agents.map((a) => (
        <div
          key={a.name}
          className="flex items-center justify-between px-3 py-2 rounded-lg"
          style={{ background: "var(--card)", border: "1px solid var(--border)" }}
        >
          <span className="text-xs" style={{ color: "var(--text)", fontFamily: "var(--font-body)" }}>{a.name}</span>
          <div className="flex items-center gap-1.5">
            <div className="w-1.5 h-1.5 rounded-full" style={{ background: "var(--green)" }} />
            <span className="text-xs" style={{ color: "var(--green)", fontFamily: "var(--font-body)" }}>Active</span>
          </div>
        </div>
      ))}
    </div>
  );
}

const modules = [
  { id: "orders", icon: "🛒", label: "Orders", preview: <OrdersPreview /> },
  { id: "inventory", icon: "📦", label: "Inventory", preview: <InventoryPreview /> },
  { id: "staff", icon: "👥", label: "Staff", preview: <StaffPreview /> },
  { id: "ugc", icon: "🎥", label: "UGC", preview: <UGCPreview /> },
  { id: "analytics", icon: "📊", label: "Analytics", preview: <AnalyticsPreview /> },
  { id: "ai", icon: "🤖", label: "AI Agents", preview: <AIPreview /> },
];

// --- MAIN PLATFORM COMPONENT ---

export default function Platform() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const dashboardRef = useRef<HTMLDivElement>(null);
  const [activeModule, setActiveModule] = useState(0);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(sectionRef.current, {
        y: 60,
        opacity: 0,
        duration: 0.8,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 80%",
          once: true,
        },
      });

      if (dashboardRef.current) {
        gsap.to(dashboardRef.current, {
          y: -6,
          duration: 3,
          yoyo: true,
          repeat: -1,
          ease: "sine.inOut",
        });
      }
    });

    const interval = setInterval(() => {
      setActiveModule((prev) => (prev + 1) % modules.length);
    }, 4000); // 4s for smoother viewing

    return () => {
      ctx.revert();
      clearInterval(interval);
    };
  }, []);

  return (
    <section id="platform" ref={sectionRef} className="py-32 px-6" style={{ background: "var(--bg)" }}>
      <div className="max-w-7xl mx-auto">
        
        {/* Header */}
        <div className="text-center mb-24">
          <RevealText delay={0}>
            <p className="uppercase tracking-widest text-xs mb-4" style={{ fontFamily: "var(--font-body)", color: "var(--gold)", letterSpacing: "0.2em" }}>
              The BrewOS Platform
            </p>
          </RevealText>
          <RevealText delay={100}>
            <h2 style={{ fontFamily: "var(--font-display)", fontSize: "clamp(44px, 5vw, 72px)", lineHeight: "1.05" }}>
              <span style={{ color: "var(--text)" }}>One Platform.</span>
              <br />
              <span style={{ color: "var(--gold)", fontStyle: "italic" }}>Six Modules.</span>
            </h2>
          </RevealText>
        </div>

        {/* --- SPLIT LAYOUT: DASHBOARD + ROBO --- */}
        <div className="flex flex-col lg:flex-row items-center justify-between gap-12 lg:gap-6">
          
          {/* LEFT: Dashboard mockup (65% width) */}
          <div
            ref={dashboardRef}
            className="w-full lg:w-[65%] rounded-2xl overflow-hidden"
            style={{
              background: "var(--surface)",
              border: "1px solid var(--border)",
              boxShadow: "0 40px 80px rgba(0,0,0,0.6)",
            }}
          >
            <div className="flex">
              {/* Sidebar */}
              <div className="hidden md:flex flex-col items-center gap-2 py-6" style={{ width: "64px", borderRight: "1px solid var(--border)", background: "var(--bg)" }}>
                {modules.map((mod, i) => (
                  <button
                    key={mod.id}
                    onClick={() => setActiveModule(i)}
                    className="w-10 h-10 rounded-xl flex items-center justify-center text-base transition-all duration-200"
                    style={{
                      background: activeModule === i ? "var(--gold)" : "transparent",
                      border: activeModule === i ? "none" : "1px solid var(--border)",
                    }}
                  >
                    {mod.icon}
                  </button>
                ))}
              </div>

              {/* Main content area */}
              <div className="flex-1 p-6" style={{ minHeight: "400px" }}>
                {/* Mobile tab row */}
                <div className="flex md:hidden gap-2 mb-4 overflow-x-auto pb-2">
                  {modules.map((mod, i) => (
                    <button
                      key={mod.id}
                      onClick={() => setActiveModule(i)}
                      className="flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs whitespace-nowrap transition-all"
                      style={{
                        background: activeModule === i ? "var(--gold)" : "var(--card)",
                        color: activeModule === i ? "#0A0705" : "var(--muted)",
                        fontFamily: "var(--font-body)",
                        border: "1px solid var(--border)",
                      }}
                    >
                      {mod.icon} {mod.label}
                    </button>
                  ))}
                </div>

                {/* Module title bar */}
                <div className="flex items-center gap-2 mb-6 pb-4" style={{ borderBottom: "1px solid var(--border)" }}>
                  <span style={{ fontSize: "18px" }}>{modules[activeModule].icon}</span>
                  <h3 style={{ fontFamily: "var(--font-display)", fontSize: "20px", color: "var(--text)" }}>
                    {modules[activeModule].label}
                  </h3>
                  <span className="ml-auto text-xs px-2 py-0.5 rounded-full" style={{ background: "rgba(76,175,125,0.15)", color: "var(--green)", fontFamily: "var(--font-body)" }}>
                    Live
                  </span>
                </div>

                {/* Module preview with crossfade */}
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeModule}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.3 }}
                  >
                    {modules[activeModule].preview}
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </div>

          {/* RIGHT: Spline Robo (30% width) */}
          <div className="w-full lg:w-[32%] h-[450px] lg:h-[550px] relative">
            <Spline 
              scene="https://prod.spline.design/ddEZ-ELgUwsCszI5/scene.splinecode" 
              className="w-full h-full"
            />
          </div>

        </div>
      </div>
    </section>
  );
}