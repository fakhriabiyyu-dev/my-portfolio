import React from 'react';

export default function Navbar() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-slate-950/80 backdrop-blur-md border-b border-slate-800/60">
      <div className="max-w-5xl mx-auto px-6 h-16 flex items-center justify-between">
        <a href="#" className="text-lg font-bold text-white tracking-wider hover:text-teal-400 transition-colors">
          ABIYYU<span className="text-teal-400">.</span>
        </a>

        <ul className="flex items-center gap-6 text-sm font-medium text-slate-400">
          <li>
            <a href="#about" className="hover:text-teal-400 transition-colors">
              Tentang
            </a>
          </li>
          <li>
            <a href="#skills" className="hover:text-teal-400 transition-colors">
              Skills
            </a>
          </li>
          <li>
            <a href="#projects" className="hover:text-teal-400 transition-colors">
              Proyek
            </a>
          </li>
        </ul>
      </div>
    </nav>
  );
}