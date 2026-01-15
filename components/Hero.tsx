import React from 'react';
import { ArrowDown } from 'lucide-react';
import { useLanguage } from '../LanguageContext';

export const Hero: React.FC = () => {
  const { content } = useLanguage();
  const { meta, objective, ui } = content;

  return (
    <section className="min-h-[90vh] flex flex-col justify-center px-6 md:px-12 lg:px-24 pt-20 pb-10 border-b border-gray-100">
      <div className="max-w-4xl animate-fade-in-up">
        <span className="inline-block py-1 px-3 border border-black rounded-full text-xs font-medium tracking-wider mb-6">
          {meta.term} — {meta.code}
        </span>
        <h1 className="text-5xl md:text-7xl font-bold tracking-tighter mb-4 text-neutral-900 leading-[1.1]">
          {meta.name}
        </h1>
        <h2 className="text-xl md:text-2xl text-neutral-500 font-light mb-12">
          {meta.institution}
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 border-t border-gray-200 pt-8">
          <div className="col-span-2">
            <h3 className="text-sm font-bold uppercase tracking-widest mb-3 text-neutral-400">{ui.hero.objective}</h3>
            <p className="text-lg leading-relaxed text-neutral-800 font-light">
              {objective}
            </p>
          </div>
          <div className="flex flex-col gap-4">
             <div>
                <h3 className="text-sm font-bold uppercase tracking-widest mb-1 text-neutral-400">{ui.hero.credits}</h3>
                <p className="text-lg">{meta.credits} / {meta.hours}</p>
             </div>
             <div>
                <h3 className="text-sm font-bold uppercase tracking-widest mb-1 text-neutral-400">{ui.hero.prerequisites}</h3>
                <div className="flex flex-wrap gap-2">
                  {meta.prerequisites.map(pre => (
                    <span key={pre} className="text-sm bg-neutral-100 px-2 py-1 rounded text-neutral-600">{pre}</span>
                  ))}
                </div>
             </div>
          </div>
        </div>
      </div>
      
      <div className="mt-auto pt-12 flex justify-center md:justify-start">
        <a href="#curriculum" className="group flex items-center gap-2 text-sm font-medium text-neutral-400 hover:text-black transition-colors">
          {ui.hero.scroll}
          <ArrowDown className="w-4 h-4 group-hover:translate-y-1 transition-transform" />
        </a>
      </div>
    </section>
  );
};