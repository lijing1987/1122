import React, { useState } from 'react';
import { ChevronRight, Clock, Target, BookOpen } from 'lucide-react';
import { useLanguage } from '../LanguageContext';

export const Curriculum: React.FC = () => {
  const { content } = useLanguage();
  const { chapters, ui } = content;
  const [activeId, setActiveId] = useState<number | null>(1);

  return (
    <section id="curriculum" className="py-24 px-6 md:px-12 lg:px-24 bg-white">
      <div className="max-w-6xl mx-auto">
        <div className="mb-16">
          <h2 className="text-3xl font-bold tracking-tight mb-2">{ui.curriculum.title}</h2>
          <p className="text-neutral-500">{ui.curriculum.subtitle}</p>
        </div>

        <div className="border-t border-neutral-200">
          {chapters.map((chapter) => {
            const isActive = activeId === chapter.id;
            return (
              <div 
                key={chapter.id} 
                className={`group border-b border-neutral-200 transition-all duration-500 ${isActive ? 'bg-neutral-50' : 'hover:bg-neutral-50'}`}
              >
                <button 
                  onClick={() => setActiveId(isActive ? null : chapter.id)}
                  className="w-full text-left py-8 md:py-10 flex flex-col md:flex-row md:items-baseline justify-between gap-4 outline-none"
                >
                  <div className="flex items-baseline gap-6 md:w-1/3">
                    <span className="text-xs font-mono text-neutral-400">0{chapter.id}</span>
                    <h3 className={`text-2xl md:text-3xl font-medium tracking-tight transition-colors ${isActive ? 'text-black' : 'text-neutral-800'}`}>
                      {chapter.title}
                    </h3>
                  </div>
                  
                  <div className="flex items-center gap-6 text-neutral-500 md:w-1/3 justify-end md:justify-start">
                    <div className="flex items-center gap-2">
                      <Clock className="w-4 h-4" />
                      <span className="font-mono text-sm">{chapter.hours} {ui.curriculum.hours}</span>
                    </div>
                  </div>

                  <div className="hidden md:flex justify-end md:w-1/3 pr-4">
                     <div className={`w-8 h-8 rounded-full border border-neutral-300 flex items-center justify-center transition-transform duration-300 ${isActive ? 'rotate-90 bg-black border-black text-white' : 'group-hover:border-black'}`}>
                        <ChevronRight className="w-4 h-4" />
                     </div>
                  </div>
                </button>

                <div className={`overflow-hidden transition-all duration-500 ease-in-out ${isActive ? 'max-h-[600px] opacity-100 pb-10' : 'max-h-0 opacity-0'}`}>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-4">
                    
                    {/* Content Column */}
                    <div className="md:col-start-1 md:pl-12">
                      <h4 className="flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-neutral-400 mb-4">
                        <BookOpen className="w-4 h-4" /> {ui.curriculum.content}
                      </h4>
                      <ul className="space-y-3">
                        {chapter.content.map((item, idx) => (
                          <li key={idx} className="flex items-start gap-3 text-neutral-700">
                            <span className="block w-1 h-1 rounded-full bg-neutral-300 mt-2.5 flex-shrink-0" />
                            <span className="font-light leading-relaxed">{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Requirements Column */}
                    <div>
                      <h4 className="flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-neutral-400 mb-4">
                        <Target className="w-4 h-4" /> {ui.curriculum.requirements}
                      </h4>
                      <p className="text-neutral-700 font-light leading-relaxed">
                        {chapter.requirements}
                      </p>
                    </div>

                    {/* Focus Column */}
                    <div className="bg-white p-6 border border-neutral-100 shadow-sm rounded-sm">
                       <h4 className="text-sm font-bold uppercase tracking-wider text-black mb-3 border-b pb-2 border-neutral-100">
                         {ui.curriculum.focus}
                       </h4>
                       <p className="text-sm text-neutral-600 font-light leading-relaxed">
                         {chapter.focus}
                       </p>
                    </div>

                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};