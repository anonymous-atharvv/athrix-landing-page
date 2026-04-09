"use client";

import { motion } from "framer-motion";
import { Cpu, Zap, Shield, GitBranch } from "lucide-react";

const techs = [
  { name: "Predictive Intelligence", desc: "Advanced forecasting models for system optimization.", icon: Zap },
  { name: "Real-time Fusion", desc: "Integrating million data points per second across endpoints.", icon: GitBranch },
  { name: "Secure Mesh", desc: "Encryption at the architectural level for total privacy.", icon: Shield },
  { name: "Modular Core", desc: "Scaled intelligence that grows with your ecosystem.", icon: Cpu },
];

export default function Technology() {
  return (
    <section id="technology" className="py-24 relative bg-deep-black overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-white/10 to-transparent" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full opacity-20 pointer-events-none">
         <div className="absolute top-0 bottom-0 left-1/2 w-[1px] bg-brand-cyan/20 blur-[2px]" />
         <div className="absolute left-0 right-0 top-1/2 h-[1px] bg-brand-cyan/20 blur-[2px]" />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
            className="flex flex-col gap-4"
          >
             <div className="grid grid-cols-2 gap-4">
                {techs.map((t, i) => (
                  <div key={t.name} className={`p-8 glass rounded-2xl ${i % 2 === 1 ? 'mt-8' : ''}`}>
                    <t.icon className="text-brand-cyan mb-4" size={24} />
                    <h4 className="text-white font-bold mb-2">{t.name}</h4>
                    <p className="text-xs text-gray-500 leading-relaxed">{t.desc}</p>
                  </div>
                ))}
             </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <span className="text-brand-cyan text-sm font-bold tracking-[0.2em] uppercase mb-4 block">Engineered for Scale</span>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-8 tracking-tighter leading-none">
              Built on <br />
              <span className="text-gradient">Unified Architecture.</span>
            </h2>
            <p className="text-gray-400 text-lg mb-8 max-w-lg">
              Our technology stack is designed from the ground up for high-availability environments where latency and precision are non-negotiable.
            </p>
            <ul className="space-y-4">
               {["Native AI Integration", "Sub-millisecond latency", "Fragmented system unification"].map((item) => (
                 <li key={item} className="flex items-center gap-3 text-white font-medium">
                    <div className="w-1.5 h-1.5 rounded-full bg-brand-cyan glow-cyan" />
                    {item}
                 </li>
               ))}
            </ul>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
