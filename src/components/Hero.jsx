import React from 'react';
import { Github, Linkedin, Mail, ArrowUpRight } from 'lucide-react';
import { motion } from 'framer-motion';

export default function Hero() {
  return (
    <section id="about" className="flex flex-col md:flex-row items-center justify-between gap-8 pt-8">
      {/* Animasi untuk Teks */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="space-y-4 max-w-2xl"
      >
        <div className="inline-block px-3 py-1 bg-teal-500/10 text-teal-400 rounded-full text-xs font-semibold tracking-wide uppercase border border-teal-500/20">
          Available for Projects & Collaboration
        </div>
        
        <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-white">
          Muhammad Fakhri Abiyyu
        </h1>
        
        <p className="text-lg text-slate-400 leading-relaxed">
          Aku berfokus pada pengembangan teknologi yang tidak hanya fungsional, tetapi juga menghadirkan pengalaman digital yang menarik dan berdampak.
        </p>

        {/* Action Buttons */}
        <div className="flex flex-wrap items-center gap-4 pt-2">
          <a
            href="#projects"
            className="inline-flex items-center gap-2 px-5 py-2.5 bg-teal-500 hover:bg-teal-400 text-slate-950 font-semibold rounded-lg transition-all"
          >
            Lihat Proyek <ArrowUpRight className="w-4 h-4" />
          </a>
          
          <div className="flex items-center gap-3 text-slate-400">
            <a href="https://github.com" target="_blank" rel="noreferrer" className="p-2 hover:text-teal-400 transition-colors">
              <Github className="w-5 h-5" />
            </a>
            <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="p-2 hover:text-teal-400 transition-colors">
              <Linkedin className="w-5 h-5" />
            </a>
            <a href="mailto:email@example.com" className="p-2 hover:text-teal-400 transition-colors">
              <Mail className="w-5 h-5" />
            </a>
          </div>
        </div>
      </motion.div>

      {/* Animasi untuk Foto Profil */}
      <motion.div 
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6, delay: 0.2 }}
        className="relative group"
      >
        <div className="absolute -inset-1 bg-gradient-to-r from-teal-500 to-cyan-500 rounded-full blur opacity-30 group-hover:opacity-70 transition duration-500"></div>
        <img
          src="/assets/hero.png" 
          alt="Profile"
          className="relative rounded-full w-44 h-44 sm:w-52 sm:h-52 object-cover border-2 border-slate-800 shadow-2xl"
        />
      </motion.div>
    </section>
  );
}