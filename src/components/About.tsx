"use client";

import { motion } from "framer-motion";

export default function About() {
  return (
    <section id="about" className="py-24 bg-deep-black overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-8 tracking-tighter">
              The Intelligence <span className="text-brand-cyan">Engine.</span>
            </h2>
            <div className="space-y-6 text-gray-400 text-lg leading-relaxed">
              <p>
                Athrix is an advanced technology company focused on engineering intelligent systems that redefine decision-making across healthcare, infrastructure, and digital ecosystems.
              </p>
              <p>
                We are building the <span className="text-white font-semibold">intelligence layer</span> of the future—a real-time AI brain that integrates fragmented systems into a single, cohesive intelligent layer.
              </p>
              <p>
                Our vision is to transform how critical infrastructure operates, moving from passive tools to active <span className="text-white font-semibold">decision systems</span> that anticipate needs and optimize outcomes.
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="aspect-square glass rounded-3xl p-1 glow-cyan overflow-hidden">
              <div className="w-full h-full bg-deep-black rounded-[22px] flex items-center justify-center relative overflow-hidden">
                 {/* Decorative elements */}
                 <div className="absolute inset-0 bg-gradient-to-br from-brand-blue/10 to-transparent" />
                 <div className="w-2/3 h-2/3 border border-white/5 rounded-full animate-pulse" />
                 <div className="absolute w-1/2 h-1/2 border border-brand-cyan/20 rounded-full animate-pulse-slow" />
                 
                 <div className="z-10 text-center">
                   <div className="text-7xl font-bold text-white mb-2 tracking-tighter">99.9%</div>
                   <div className="text-brand-cyan text-sm font-bold tracking-widest uppercase">System Uptime</div>
                 </div>
              </div>
            </div>
            
            {/* Top-right card */}
            <div className="absolute -top-6 -right-6 glass p-6 rounded-2xl hidden md:block">
               <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-lg bg-brand-cyan/20 flex items-center justify-center">
                     <div className="w-4 h-4 bg-brand-cyan rounded-full animate-ping" />
                  </div>
                  <div>
                    <div className="text-white font-bold">Real-time</div>
                    <div className="text-xs text-gray-500 uppercase">Processing</div>
                  </div>
               </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
