"use client";

import { motion } from "framer-motion";
import { HeartPulse, Database, Monitor } from "lucide-react";

const products = [
  {
    name: "Athrix Health",
    description: "A real-time hospital intelligence system that integrates fragmented medical data into a single intelligent layer.",
    icon: HeartPulse,
    color: "from-red-500/20 to-brand-blue/20",
    accent: "text-brand-cyan",
  },
  {
    name: "Athrix Core",
    description: "The central intelligence engine powering large-scale decision systems across critical infrastructure.",
    icon: Database,
    color: "from-brand-blue/20 to-brand-cyan/20",
    accent: "text-white",
  },
  {
    name: "Athrix OS",
    description: "A future-ready operating system designed to manage and orchestrate intelligent environments.",
    icon: Monitor,
    color: "from-brand-cyan/20 to-deep-black",
    accent: "text-brand-cyan",
  },
];

export default function Products() {
  return (
    <section id="products" className="py-24 relative overflow-hidden">
      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 tracking-tighter text-white">
            System <span className="text-gradient">Ecosystem.</span>
          </h2>
          <p className="text-gray-400 max-w-xl mx-auto">
            A unified suite of intelligent tools designed to optimize the most complex environments.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {products.map((product, index) => (
            <motion.div
              key={product.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2, duration: 0.8 }}
              whileHover={{ y: -10 }}
              className="group relative"
            >
              <div className="h-full glass rounded-3xl p-8 transition-all duration-300 group-hover:border-brand-cyan/30 group-hover:shadow-[0_0_40px_rgba(0,242,255,0.1)] overflow-hidden">
                 {/* Gradient Background */}
                 <div className={`absolute inset-0 bg-gradient-to-br ${product.color} opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />
                 
                 <div className="relative z-10">
                   <div className="w-16 h-16 rounded-2xl bg-white/5 flex items-center justify-center mb-8 group-hover:bg-brand-cyan group-hover:text-deep-black transition-all duration-300">
                      <product.icon size={32} />
                   </div>
                   <h3 className={`text-2xl font-bold mb-4 tracking-tight ${product.accent}`}>
                     {product.name}
                   </h3>
                   <p className="text-gray-400 leading-relaxed group-hover:text-gray-300 transition-colors">
                     {product.description}
                   </p>
                   
                   <div className="mt-8 flex items-center text-sm font-bold tracking-widest uppercase opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-4 group-hover:translate-y-0 text-brand-cyan">
                     Learn More —
                   </div>
                 </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
