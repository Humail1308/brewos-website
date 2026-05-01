"use client";
import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence, useInView } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";

const IMAGE_BASE_PATH = "/images/"; 

const painPoints = [
  {
    id: 1,
    title: "Orders Scattered",
    description: "Orders from WhatsApp, calls, and walk-ins are all over the place. No central tracking means missed sales and confused staff.",
    image: `${IMAGE_BASE_PATH}card-01.png`,
  },
  {
    id: 2,
    title: "Inventory Blindness",
    description: "Not knowing what's in stock leads to over-ordering or running out of bestsellers. Manual counting is a nightmare.",
    image: `${IMAGE_BASE_PATH}card-02.png`,
  },
  {
    id: 3,
    title: "Staff Management Chaos",
    description: "Shift tracking on paper, manual payroll calculations, and no accountability leads to high turnover and errors.",
    image: `${IMAGE_BASE_PATH}card-03.png`,
  },
  {
    id: 4,
    title: "No UGC System",
    description: "Finding creators is manual, tracking content is impossible, and you miss out on the most powerful marketing tool.",
    image: `${IMAGE_BASE_PATH}card-04.png`,
  },
  {
    id: 5,
    title: "Zero Business Insights",
    description: "You don't know your daily profit, peak hours, or customer retention. You're flying blind without real-time data.",
    image: `${IMAGE_BASE_PATH}card-05.png`,
  },
  {
    id: 6,
    title: "Customers Walk Away",
    description: "Long wait times and impersonal service mean customers don't return. No loyalty system to keep them hooked.",
    image: `${IMAGE_BASE_PATH}card-06.png`,
  },
];

const PainPoints = () => {
  const [index, setIndex] = useState(0);
  const [progress, setProgress] = useState(0);
  const sectionRef = useRef(null);
  
  const isInView = useInView(sectionRef, { amount: 0.3, once: false });

  const timerRef = useRef<NodeJS.Timeout | null>(null);
  const progressTimerRef = useRef<NodeJS.Timeout | null>(null);

  const resetAutoSlide = () => {
    if (timerRef.current) clearInterval(timerRef.current);
    if (progressTimerRef.current) clearInterval(progressTimerRef.current);
    
    setProgress(0);
    
    if (isInView) {
      progressTimerRef.current = setInterval(() => {
        setProgress((prev) => (prev >= 100 ? 0 : prev + 1));
      }, 50);

      timerRef.current = setInterval(() => {
        setIndex((prev) => (prev + 1) % painPoints.length);
      }, 5000);
    }
  };

  useEffect(() => {
    resetAutoSlide();
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
      if (progressTimerRef.current) clearInterval(progressTimerRef.current);
    };
  }, [isInView]);

  const nextSlide = () => {
    setIndex((prev) => (prev + 1) % painPoints.length);
    resetAutoSlide();
  };

  const prevSlide = () => {
    setIndex((prev) => (prev - 1 + painPoints.length) % painPoints.length);
    resetAutoSlide();
  };

  return (
    <section ref={sectionRef} className="py-24 md:py-40 px-6 bg-black text-white overflow-hidden relative font-sans">
      
      {/* CENTERED HEADING WITH REVEAL ANIMATION */}
      <div className="max-w-4xl mx-auto mb-24 text-center">
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false }}
          transition={{ duration: 0.6 }}
          className="text-[var(--gold)] uppercase text-[11px] font-medium tracking-[0.2em] mb-6 font-sans"
        >
          The Problem
        </motion.p>
        
        <motion.h2 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-5xl md:text-8xl font-serif leading-tight mb-8"
        >
          Stop Guessing. <br />
          <span className="italic text-[var(--gold)]">Start Scaling.</span>
        </motion.h2>

        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-gray-400 text-xl md:text-2xl font-light max-w-2xl mx-auto leading-relaxed font-sans"
        >
          Running a cafe manually isn't just hard, it's expensive. BrewOS fixes the leaks that are draining your profit.
        </motion.p>
      </div>

      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-20 items-center relative z-10">
        
        {/* LEFT SIDE: LARGER CARDS STACK */}
        <div className="relative h-[500px] md:h-[650px] flex items-center justify-center lg:justify-start">
          <AnimatePresence>
          {painPoints.map((item, i) => (
            i <= index && (
              <motion.img
                key={item.id}
                src={item.image}
                alt={item.title}
                initial={{ x: 400, opacity: 0, rotate: 10 }}
                animate={{ 
                  x: i * 45, 
                  opacity: 1,
                  rotate: 0,
                  scale: i === index ? 1.1 : 1, 
                  zIndex: i,
                  filter: i === index ? "brightness(1.1) contrast(1.1)" : "brightness(0.4) blur(2px)",
                }}
                exit={{ x: -100, opacity: 0 }}
                transition={{ type: "spring", stiffness: 70, damping: 15 }}
                className="absolute w-[300px] md:w-[450px] drop-shadow-[0_30px_60px_rgba(212,175,55,0.25)] object-contain"
              />
            )
          ))}
          </AnimatePresence>
          
          {/* Decorative Glow */}
          <div className="absolute top-1/2 left-[0%] transform -translate-y-1/2 w-[500px] h-[500px] rounded-full blur-[120px] z-[-1]" style={{ backgroundColor: 'var(--gold)', opacity: 0.05 }} />
        </div>

        {/* RIGHT SIDE: PREMIUM DESCRIPTION BOX */}
        <div className="relative z-10">
          <AnimatePresence mode="wait">
            <motion.div
              key={index}
              initial={{ x: 100, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: -100, opacity: 0 }}
              transition={{ duration: 0.5, ease: "circOut" }}
              className="p-10 md:p-16 rounded-[2.5rem] bg-gradient-to-br from-[#0a0a0a] to-black border shadow-[0_50px_100px_-20px_rgba(0,0,0,1)] relative overflow-hidden"
              style={{ borderColor: 'rgba(212, 175, 55, 0.2)' }}
            >
              {/* Progress Line */}
              <div 
                className="absolute bottom-0 left-0 h-[4px]" 
                style={{ 
                  backgroundColor: 'var(--gold)', 
                  width: `${progress}%`, 
                  transition: 'width 0.05s linear',
                  boxShadow: '0 0 10px var(--gold)'
                }} 
              />

              <div className="flex items-center gap-6 mb-10">
                <span className="text-[var(--gold)] uppercase opacity-80 font-sans text-[11px] font-medium tracking-[0.2em]">Module 0{index + 1}</span>
                <div className="flex gap-3">
                  {painPoints.map((_, i) => (
                    <div 
                      key={i} 
                      className={`h-[3px] rounded-full transition-all duration-700 ${i === index ? "w-12" : "w-4 bg-white/10"}`} 
                      style={i === index ? { backgroundColor: 'var(--gold)' } : {}}
                    />
                  ))}
                </div>
              </div>

              {/* CARD TITLE - PLAYFAIR DISPLAY via Tailwind font-serif */}
              <h3 className="text-4xl md:text-6xl font-serif mb-10 text-[var(--gold)] tracking-tight">
                {painPoints[index].title}
              </h3>

              {/* DESCRIPTION - GEIST via Tailwind font-sans */}
              <p className="text-gray-400 text-xl md:text-2xl leading-relaxed mb-14 font-light font-sans">
                {painPoints[index].description}
              </p>

              {/* Navigation Controls */}
              <div className="flex gap-8">
                <button 
                  onClick={prevSlide} 
                  className="w-16 h-16 rounded-full border flex items-center justify-center transition-all duration-500 group"
                  style={{ borderColor: 'rgba(212, 175, 55, 0.3)' }}
                >
                  <ChevronLeft size={28} className="text-[var(--gold)]" />
                </button>
                <button 
                  onClick={nextSlide} 
                  className="w-16 h-16 rounded-full border flex items-center justify-center transition-all duration-500 group"
                  style={{ borderColor: 'rgba(212, 175, 55, 0.3)' }}
                >
                  <ChevronRight size={28} className="text-[var(--gold)]" />
                </button>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};

export default PainPoints;