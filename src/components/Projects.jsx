// import React from 'react';
// import { ExternalLink, Github } from 'lucide-react';

// const projectsList = [
//   {
//     title: 'Sara Seo / Personal AI Assistant',
//     description: 'Aplikasi asisten AI kustom yang memanfaatkan Groq API dan Llama 3 untuk interaksi pemrosesan bahasa alami secara cepat.',
//     tech: ['Python', 'Streamlit', 'Groq API'],
//     github: 'https://github.com/username/repository-kamu',
//     demo: 'https://link-demo-kamu.com'
//   },
//   {
//     title: 'Sistem Update Password',
//     description: 'Aplikasi web untuk pengelolaan dan pembaruan kata sandi pengguna secara dinamis dan aman.',
//     tech: ['PHP', 'Tailwind CSS', 'MySQL'],
//     github: 'https://github.com/username/repository-kamu',
//     demo: 'https://link-demo-kamu.com'
//   }
// ];

import React from 'react';
import { ExternalLink, Github } from 'lucide-react';
import { motion } from 'framer-motion';

const projectsList = [
  {
    title: 'Sara Seo / Personal AI Assistant',
    description: 'Aplikasi asisten AI kustom yang memanfaatkan Groq API dan Llama 3 untuk interaksi pemrosesan bahasa alami secara cepat.',
    tech: ['Python', 'Streamlit', 'Groq API'],
    github: 'https://github.com',
    demo: 'https://demo.com'
  },
  {
    title: 'Sistem Update Password',
    description: 'Aplikasi web untuk pengelolaan dan pembaruan kata sandi pengguna secara dinamis dan aman.',
    tech: ['PHP', 'Tailwind CSS', 'MySQL'],
    github: 'https://github.com',
    demo: 'https://demo.com'
  }
];

export default function Projects() {
  return (
    <section id="projects" className="space-y-6">
      <motion.h2 
        initial={{ opacity: 0, x: -20 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="text-2xl font-bold text-white tracking-tight"
      >
        Proyek Pilihan
      </motion.h2>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {projectsList.map((project, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: idx * 0.1 }}
            className="group relative bg-slate-900/60 border border-slate-800/80 hover:border-teal-500/50 rounded-xl p-6 transition-all duration-300 flex flex-col justify-between"
          >
            <div className="space-y-3">
              <h3 className="text-xl font-semibold text-slate-100 group-hover:text-teal-400 transition-colors">
                {project.title}
              </h3>
              <p className="text-slate-400 text-sm leading-relaxed">
                {project.description}
              </p>
            </div>

            <div className="pt-6 space-y-4">
              <div className="flex flex-wrap gap-2">
                {project.tech.map((t, i) => (
                  <span key={i} className="text-xs px-2.5 py-1 bg-teal-500/10 text-teal-300 rounded-md border border-teal-500/20">
                    {t}
                  </span>
                ))}
              </div>

              <div className="flex items-center gap-4 pt-2 text-slate-400">
                <a href={project.github} target="_blank" rel="noreferrer" className="hover:text-white flex items-center gap-1.5 text-xs">
                  <Github className="w-4 h-4" /> Code
                </a>
                <a href={project.demo} target="_blank" rel="noreferrer" className="hover:text-teal-400 flex items-center gap-1.5 text-xs">
                  <ExternalLink className="w-4 h-4" /> Live Demo
                </a>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}