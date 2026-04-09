"use client";

import { motion } from "framer-motion";

export default function Vision() {
  return (
    <section id="vision" className="py-32 relative overflow-hidden bg-white/5">
       {/* Background Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-brand-cyan/10 blur-[150px] opacity-30 pointer-events-none" />
      
      <div className="container mx-auto px-6 text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="max-w-4xl mx-auto"
        >
          <h2 className="text-4xl md:text-6xl font-bold mb-10 tracking-tighter leading-[1.1]">
            "We are building the <span className="text-gradient">intelligence layer</span> of the future."
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-brand-blue to-brand-cyan mx-auto mb-10" />
          <p className="text-xl md:text-2xl text-gray-400 leading-relaxed font-light">
            Our mission is to transform fragmented, disconnected digital ecosystems into unified, intelligent organisms. By engineering intelligence directly into the infrastructure of society, we enable a future where technology works with human precision and AI-driven speed.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
