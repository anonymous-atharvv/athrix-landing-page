"use client";

import { motion } from "framer-motion";
import { ChevronRight } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-brand-blue/20 rounded-full blur-[120px] animate-pulse-slow" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-brand-cyan/20 rounded-full blur-[120px] animate-pulse-slow font-delay-2000" />
        
        {/* Abstract Grid */}
        <div 
          className="absolute inset-0 opacity-[0.03]" 
          style={{ 
            backgroundImage: "linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)",
            backgroundSize: "50px 50px" 
          }} 
        />
      </div>

      <div className="container mx-auto px-6 relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <span className="inline-block px-4 py-1.5 mb-6 text-xs font-bold tracking-widest uppercase text-brand-cyan border border-brand-cyan/30 rounded-full bg-brand-cyan/5">
            The Intelligence Layer
          </span>
          <h1 className="text-6xl md:text-8xl lg:text-9xl font-bold tracking-tighter mb-8 leading-[0.9] font-display">
            <span className="block text-white">Engineering</span>
            <span className="block text-gradient">Intelligence.</span>
          </h1>
          <p className="max-w-2xl mx-auto text-lg md:text-xl text-gray-400 mb-10 leading-relaxed font-sans">
            Building intelligent systems for healthcare and beyond. Athrix integrates fragmented medical ecosystems into a unified real-time AI brain.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
            <button className="group px-10 py-4 rounded-lg bg-gradient-to-br from-brand-cyan to-brand-blue text-deep-black font-bold flex items-center transition-all duration-300 hover:scale-105 active:scale-95 glow-cyan">
              Get Started
              <ChevronRight className="ml-2 group-hover:translate-x-1 transition-transform" size={20} />
            </button>
            <button className="px-10 py-4 rounded-lg glass text-white font-bold transition-all duration-300 hover:bg-white/10 active:scale-95 ghost-border">
              View Protocol
            </button>
          </div>
        </motion.div>

        {/* Floating Infinity/Neural Symbol Animation */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 0.1, scale: 1 }}
          transition={{ delay: 0.5, duration: 2 }}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none -z-10"
        >
          <svg width="800" height="400" viewBox="0 0 800 400" fill="none" xmlns="http://www.w3.org/2000/svg">
             <path 
              d="M200 200C200 100 300 100 400 200C500 300 600 300 600 200C600 100 500 100 400 200C300 300 200 300 200 200Z" 
              stroke="url(#paint0_linear)" 
              strokeWidth="2" 
              strokeDasharray="10 10"
              className="animate-[spin_60s_linear_infinite]"
            />
            <defs>
              <linearGradient id="paint0_linear" x1="200" y1="200" x2="600" y2="200" gradientUnits="userSpaceOnUse">
                <stop stopColor="#0066FF" />
                <stop offset="1" stopColor="#00F2FF" />
              </linearGradient>
            </defs>
          </svg>
        </motion.div>
      </div>

      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce opacity-20">
        <div className="w-1 h-12 rounded-full bg-gradient-to-b from-white to-transparent" />
      </div>
    </section>
  );
}
