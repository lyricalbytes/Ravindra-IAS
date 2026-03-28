"use client";

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion';
import { 
  GraduationCap, 
  Trophy, 
  ArrowRight, 
  Sparkles, 
  Zap, 
  ChevronRight, 
  Globe, 
  Bell, 
  Target, 
  BarChart3, 
  BrainCircuit,
  FileText,
  Users,
  Download
} from 'lucide-react';

// --- HELPER: Animated Counter for Stats ---
const AnimatedNumber = ({ value }: { value: number }) => {
  const [displayValue, setDisplayValue] = useState(0);
  useEffect(() => {
    let start = 0;
    const duration = 2000;
    const increment = value / (duration / 16);
    const timer = setInterval(() => {
      start += increment;
      if (start >= value) {
        setDisplayValue(value);
        clearInterval(timer);
      } else {
        setDisplayValue(Math.floor(start));
      }
    }, 16);
    return () => clearInterval(timer);
  }, [value]);
  return <span>{displayValue}+</span>;
};

export default function RavindraIASElite() {
  const [mounted, setMounted] = useState(false);
  const [activePhase, setActivePhase] = useState('Prelims');
  
  // Global Scroll for Parallax (Fixes Hydration Ref Errors)
  const { scrollYProgress } = useScroll();
  const heroOpacity = useTransform(scrollYProgress, [0, 0.2], [1, 0]);
  const heroScale = useTransform(scrollYProgress, [0, 0.2], [1, 0.9]);
  const heroY = useTransform(scrollYProgress, [0, 0.2], [0, 50]);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return <div className="min-h-screen bg-[#020617]" />;

  const phases = [
    { name: 'Prelims', icon: <Target className="w-5 h-5"/>, desc: 'Conceptual Clarity & MCQ Mastery' },
    { name: 'Mains', icon: <FileText className="w-5 h-5"/>, desc: 'Analytical Depth & Answer Writing' },
    { name: 'Personality', icon: <Users className="w-5 h-5"/>, desc: 'Demeanor & Decision Making' },
  ];

  return (
    <div className="min-h-screen bg-[#020617] text-slate-200 selection:bg-amber-500/30 overflow-x-hidden font-sans">
      
      {/* 1. LIVE NEWS TICKER */}
      <div className="fixed top-0 w-full z-[70] bg-gradient-to-r from-amber-400 to-amber-600 text-black overflow-hidden h-9 flex items-center border-b border-black/10 shadow-lg">
        <motion.div 
          animate={{ x: ["100%", "-100%"] }}
          transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
          className="whitespace-nowrap flex gap-16 font-black text-[10px] uppercase tracking-[0.2em]"
        >
          <span>• Prelims '26 Integrated Batch: 8 Seats Left</span>
          <span>• AIR 03 Ishan Pathak's Ethics Notes Released</span>
          <span>• Gwalior Offline Center: New Batch Starts May 1st</span>
          <span>• AI Rank Predictor Beta Access for Enrolled Students</span>
        </motion.div>
      </div>

      {/* 2. FLOATING NAV DOCK */}
      <nav className="fixed top-14 left-1/2 -translate-x-1/2 z-50 w-[95%] max-w-2xl">
        <motion.div 
          initial={{ y: -100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="bg-white/5 backdrop-blur-xl border border-white/10 px-8 py-3 rounded-full flex items-center justify-between shadow-2xl"
        >
          <div className="flex items-center gap-2.5">
            <GraduationCap className="text-amber-500 w-6 h-6" />
            <span className="font-black text-xl tracking-tighter text-white">RAVINDRA <span className="text-amber-500">IAS</span></span>
          </div>
          <div className="hidden sm:flex gap-7 text-[10px] font-black uppercase tracking-[0.2em] text-slate-400">
            <a href="#results" className="hover:text-amber-500 transition-colors">Toppers</a>
            <a href="#curriculum" className="hover:text-amber-500 transition-colors">Syllabus</a>
            <a href="#apply" className="hover:text-amber-500 transition-colors text-white">Apply</a>
          </div>
        </motion.div>
      </nav>

      {/* 3. HERO SECTION */}
      <section className="relative min-h-screen flex items-center justify-center px-4 pt-20">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_40%,rgba(30,58,138,0.2),transparent_60%)]" />
        
        <motion.div 
          style={{ opacity: heroOpacity, scale: heroScale, y: heroY }}
          className="relative z-10 text-center max-w-5xl"
        >
          <div className="mb-8 flex justify-center items-center gap-2.5 text-amber-500 font-bold text-sm bg-amber-500/10 border border-amber-500/20 px-5 py-2 rounded-full inline-flex">
            <Globe size={16} className="animate-spin" style={{ animationDuration: '8s' }} /> 
            <span className="tracking-widest uppercase text-[10px]">Delhi • Gwalior • Online</span>
          </div>

          <h1 className="text-6xl md:text-9xl font-black text-white leading-none tracking-tighter mb-10">
            CRAFT THE <br /> 
            <span className="text-transparent bg-clip-text bg-gradient-to-b from-amber-200 to-amber-600 uppercase">Nation</span>
          </h1>

          <p className="text-lg md:text-xl text-slate-400 max-w-3xl mx-auto leading-relaxed mb-14 font-medium">
            Join India's most rigorous bureaucrat-engineering program. A legacy of 28 years, now powered by AI-driven adaptive learning.
          </p>

          <div className="flex flex-col md:flex-row gap-5 justify-center">
            <button className="bg-amber-500 text-black px-12 py-5 rounded-2xl font-black text-sm uppercase tracking-widest hover:scale-105 transition-all shadow-[0_0_40px_rgba(245,158,11,0.3)]">
              Start Free Trial
            </button>
            <button className="bg-white/5 backdrop-blur-md text-white border border-white/10 px-12 py-5 rounded-2xl font-black text-sm uppercase tracking-widest hover:bg-white/10 transition-all flex items-center justify-center gap-2">
              <Download size={16} /> Syllabus '26
            </button>
          </div>
        </motion.div>
      </section>

      {/* 4. RESULTS VISUALIZER */}
      <section id="results" className="py-32 px-4 bg-slate-950/50 border-y border-white/5">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-5 gap-10 items-center">
            <div className="md:col-span-2 space-y-8">
              <h2 className="text-4xl font-black text-white tracking-tight leading-tight">THE RAVINDRA <br /> STANDARD.</h2>
              <div className="bg-white/5 border border-white/10 p-8 rounded-3xl">
                <BarChart3 className="text-amber-500 mb-4" />
                <p className="text-5xl font-black text-white mb-1"><AnimatedNumber value={450} /></p>
                <p className="text-[10px] font-black uppercase tracking-widest text-slate-500">Selections Since 2021</p>
              </div>
              <div className="bg-white/5 border border-white/10 p-8 rounded-3xl">
                <BrainCircuit className="text-amber-500 mb-4" />
                <p className="text-5xl font-black text-white mb-1">91%</p>
                <p className="text-[10px] font-black uppercase tracking-widest text-slate-500">Interview Call Success</p>
              </div>
            </div>

            <div className="md:col-span-3 grid grid-cols-2 gap-4">
              {[
                { r: "AIR 12", img: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400" },
                { r: "AIR 19", img: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400" },
                { r: "AIR 31", img: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400" },
                { r: "AIR 45", img: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400" }
              ].map((t, i) => (
                <div key={i} className="aspect-[4/5] rounded-3xl overflow-hidden relative group border border-white/10">
                  <img src={t.img} alt={t.r} className="absolute inset-0 w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-110 transition-all duration-700" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent" />
                  <p className="absolute bottom-6 left-6 text-amber-500 font-black text-2xl">{t.r}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 5. INTERACTIVE CURRICULUM */}
      <section id="curriculum" className="py-32 px-4 max-w-6xl mx-auto">
        <div className="bg-white/5 border border-white/10 rounded-[40px] p-8 md:p-16">
          <div className="flex flex-col md:flex-row gap-12">
            <div className="md:w-1/3 space-y-4">
              <h2 className="text-4xl font-black text-white mb-8">ADAPTIVE <br /> MODULES</h2>
              {phases.map((p) => (
                <button 
                  key={p.name}
                  onClick={() => setActivePhase(p.name)}
                  className={`w-full text-left p-6 rounded-2xl flex items-center gap-4 transition-all ${activePhase === p.name ? 'bg-amber-500 text-black scale-105 shadow-xl' : 'bg-white/5 text-slate-500 hover:bg-white/10'}`}
                >
                  {p.icon}
                  <span className="font-black uppercase text-xs tracking-widest">{p.name}</span>
                </button>
              ))}
            </div>
            <div className="md:w-2/3 bg-slate-900/50 border border-white/10 p-10 rounded-[32px] flex flex-col justify-center min-h-[300px]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activePhase}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.3 }}
                >
                  <Zap className="text-amber-500 mb-6" />
                  <h3 className="text-3xl font-black text-white mb-4 uppercase tracking-tighter">{activePhase} Excellence</h3>
                  <p className="text-slate-400 leading-relaxed mb-8">
                    Our {activePhase} strategy uses proprietary data models to predict high-probability UPSC themes, ensuring your preparation time is maximized for ROI.
                  </p>
                  <button className="flex items-center gap-2 text-amber-500 font-black text-[10px] uppercase tracking-[0.2em] group">
                    Download Phase Blueprint <ChevronRight size={14} className="group-hover:translate-x-2 transition-transform" />
                  </button>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </section>

      {/* 6. FINAL CALL TO ACTION */}
      <section id="apply" className="py-32 px-4">
        <div className="max-w-4xl mx-auto relative overflow-hidden bg-gradient-to-br from-amber-500 to-orange-600 rounded-[40px] p-12 md:p-24 text-center shadow-2xl">
          <div className="relative z-10">
            <Bell className="mx-auto text-black mb-6 animate-bounce" />
            <h2 className="text-5xl md:text-7xl font-black text-black mb-6 tracking-tighter leading-none">JOIN THE <br /> 2026 ELITE</h2>
            <p className="text-black/70 font-bold mb-12 max-w-md mx-auto italic">
              "We don't mass-produce. We selectively mentor 50 candidates per session for guaranteed personal growth."
            </p>
            <div className="flex flex-col md:flex-row gap-4 justify-center">
              <button className="bg-black text-white px-12 py-5 rounded-2xl font-black text-sm uppercase tracking-widest hover:scale-105 transition-transform">
                Apply Now
              </button>
              <button className="bg-white/20 border border-black/10 text-black px-12 py-5 rounded-2xl font-black text-sm uppercase tracking-widest hover:bg-white/30 transition-all">
                Mentor Chat
              </button>
            </div>
          </div>
          {/* Ambient Glow */}
          <div className="absolute top-[-20%] right-[-10%] w-96 h-96 bg-white/20 rounded-full blur-3xl" />
        </div>
      </section>

      {/* 7. FOOTER */}
      <footer className="py-20 border-t border-white/5 bg-[#010413]">
        <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row justify-between items-center gap-10 text-center md:text-left">
          <div className="flex items-center gap-2">
            <GraduationCap className="text-amber-500 w-5 h-5" />
            <span className="font-black text-lg text-white tracking-tighter uppercase">Ravindra <span className="text-amber-500">IAS</span></span>
          </div>
          <div className="flex flex-wrap justify-center gap-8 text-[9px] font-black uppercase tracking-[0.4em] text-slate-600">
            <span>Security</span>
            <span>Privacy</span>
            <span>Delhi Centers</span>
            <span>Gwalior Centers</span>
          </div>
          <p className="text-[9px] font-black uppercase tracking-[0.2em] text-slate-700 italic">
            Engineered for Civil Servants. © 2026
          </p>
        </div>
      </footer>
    </div>
  );
}