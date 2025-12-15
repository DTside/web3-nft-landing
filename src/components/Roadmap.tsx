"use client";

import { motion } from "framer-motion";

export default function Roadmap() {
  const steps = [
    {
      phase: "Phase 1",
      title: "Launch & Community",
      items: ["Website Launch", "Community Building", "Whitepaper Release", "Public Mint"]
    },
    {
      phase: "Phase 2",
      title: "Utility & Staking",
      items: ["Token Airdrop", "Staking Platform Live", "Holder Verification", "DAO Governance"]
    },
    {
      phase: "Phase 3",
      title: "Metaverse Expansion",
      items: ["3D Avatar Integration", "Land Sale", "Game Beta Access", "Partnerships"]
    }
  ];

  return (
    <section id="roadmap" className="py-20 px-6 max-w-4xl mx-auto overflow-hidden">
      <motion.h2 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="text-4xl md:text-5xl font-display font-bold text-center mb-16"
      >
        ROAD<span className="text-primary">MAP</span>
      </motion.h2>

      <div className="space-y-12 relative">
        {/* Вертикальная линия */}
        <div className="absolute left-4 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary to-transparent md:left-1/2 md:-ml-0.5"></div>

        {steps.map((step, index) => (
          <motion.div 
            key={index}
            // Анимация: четные слева, нечетные справа
            initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: index * 0.2 }}
            className={`relative flex flex-col md:flex-row gap-8 ${
              index % 2 === 0 ? "md:flex-row-reverse" : ""
            }`}
          >
            
            <div className="absolute left-4 w-4 h-4 rounded-full bg-background border-2 border-primary shadow-[0_0_10px_#7c3aed] transform -translate-x-1/2 mt-1.5 z-10 md:left-1/2"></div>
            
            <div className="hidden md:block flex-1"></div>

            <div className="flex-1 pl-12 md:pl-0">
              <div className="bg-surface p-6 rounded-2xl border border-white/5 hover:border-primary/50 transition-colors duration-300">
                <span className="text-primary font-bold tracking-widest text-sm uppercase mb-2 block">
                  {step.phase}
                </span>
                <h3 className="text-2xl font-display font-bold mb-4">{step.title}</h3>
                <ul className="space-y-2 text-gray-400">
                  {step.items.map((item, i) => (
                    <li key={i} className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 bg-accent rounded-full"></span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

          </motion.div>
        ))}
      </div>
    </section>
  );
}