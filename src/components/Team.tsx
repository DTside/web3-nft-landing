"use client";

import { Twitter, Linkedin } from "lucide-react";
import { motion } from "framer-motion";

export default function Team() {
  const members = [
    { name: "Alex Neo", role: "Founder & Visionary", color: "from-purple-500 to-indigo-500" },
    { name: "Sarah Cyber", role: "Lead Artist", color: "from-pink-500 to-rose-500" },
    { name: "Mike Code", role: "Blockchain Dev", color: "from-cyan-500 to-blue-500" },
  ];

  // Настройки анимации сетки
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.3 // Задержка 0.3с между появлением карточек
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
  };

  return (
    <section id="team" className="py-20 px-6 border-t border-white/5 bg-black/40">
      <div className="max-w-7xl mx-auto">
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-4xl md:text-5xl font-display font-bold text-center mb-16"
        >
          THE <span className="text-primary">TEAM</span>
        </motion.h2>

        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-3 gap-8"
        >
          {members.map((member, index) => (
            <motion.div 
              key={index} 
              variants={itemVariants}
              className="group bg-surface p-6 rounded-2xl border border-white/5 hover:border-primary/30 transition-all duration-300 hover:-translate-y-2 text-center"
            >
              
              <div className={`w-32 h-32 mx-auto rounded-full mb-6 bg-gradient-to-br ${member.color} p-1 shadow-lg`}>
                <div className="w-full h-full bg-black rounded-full flex items-center justify-center overflow-hidden">
                   <div className={`w-full h-full opacity-80 bg-gradient-to-br ${member.color}`}></div>
                </div>
              </div>

              <h3 className="text-xl font-bold font-display mb-1">{member.name}</h3>
              <p className="text-primary text-sm font-medium mb-4 uppercase tracking-wider">{member.role}</p>
              
              <div className="flex justify-center gap-4 text-gray-500">
                <a href="#" className="hover:text-white transition-colors"><Twitter size={20} /></a>
                <a href="#" className="hover:text-white transition-colors"><Linkedin size={20} /></a>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}