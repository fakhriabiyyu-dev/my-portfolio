import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans selection:bg-teal-300 selection:text-teal-900">
      {/* Background Effect Grid Modern */}
      <div className="fixed inset-0 -z-10 h-full w-full bg-[radial-gradient(#1e293b_1px,transparent_1px)] [background-size:16px_16px] opacity-40"></div>
      
      {/* Memanggil Komponent Navigasi */}
      <Navbar />

      {/* Konten Utama */}
      <main className="max-w-5xl mx-auto px-6 pt-24 pb-12 space-y-24">
        <Hero />
        <Skills />
        <Projects />
      </main>

      {/* Memanggil Footer */}
      <Footer />
    </div>
  );
}

export default App;