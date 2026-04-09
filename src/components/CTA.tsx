"use client";

import { motion } from "framer-motion";
import { Mail, ArrowRight } from "lucide-react";

export default function CTA() {
  return (
    <section id="contact" className="py-24 relative overflow-hidden">
      <div className="container mx-auto px-6 relative z-10">
        <div className="glass rounded-[3rem] p-12 md:p-24 text-center border-white/5 relative overflow-hidden">
          {/* Internal Glow */}
          <div className="absolute inset-0 bg-gradient-to-tr from-brand-blue/10 via-transparent to-brand-cyan/10 opacity-50" />
          
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="relative z-10"
          >
            <div className="w-20 h-20 rounded-3xl bg-brand-cyan/20 flex items-center justify-center mx-auto mb-8 border border-brand-cyan/30">
               <Mail className="text-brand-cyan" size={32} />
            </div>
            <h2 className="text-4xl md:text-6xl font-bold mb-6 tracking-tighter text-white">
              Join us in building the <span className="text-gradient">future.</span>
            </h2>
            <p className="text-gray-400 text-lg mb-12 max-w-2xl mx-auto">
              Ready to redefine your ecosystem? Get in touch to learn how Athrix Engineering can transform your operations with intelligent systems.
            </p>
            <button className="px-10 py-5 rounded-full bg-white text-deep-black font-bold flex items-center gap-2 mx-auto hover:bg-brand-cyan transition-all duration-300 transform hover:scale-105 active:scale-95">
              Get in Touch <ArrowRight size={20} />
            </button>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
