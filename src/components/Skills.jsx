import React from 'react';

const skills = [
  'Python', 'PHP', 'JavaScript', 'TypeScript', 
  'React.js', 'Tailwind CSS', 'Streamlit', 'Git & GitHub'
];

export default function Skills() {
  return (
    <section id="skills" className="space-y-4">
      <h2 className="text-2xl font-bold text-white tracking-tight">Teknologi & Skills</h2>
      <div className="flex flex-wrap gap-3">
        {skills.map((skill, index) => (
          <span
            key={index}
            className="px-4 py-2 bg-slate-900 hover:bg-slate-800 border border-slate-800 text-slate-300 rounded-lg text-sm font-medium transition-all cursor-default hover:border-teal-500/40"
          >
            {skill}
          </span>
        ))}
      </div>
    </section>
  );
}