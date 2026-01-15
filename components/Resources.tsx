import React from 'react';
import { Book, Globe, PenTool } from 'lucide-react';
import { useLanguage } from '../LanguageContext';

export const Resources: React.FC = () => {
  const { content } = useLanguage();
  const { resources, ui } = content;

  const getIcon = (type: string) => {
    switch(type) {
      case 'book': return <Book className="w-5 h-5" />;
      case 'web': return <Globe className="w-5 h-5" />;
      case 'tool': return <PenTool className="w-5 h-5" />;
      default: return <Book className="w-5 h-5" />;
    }
  };

  return (
    <section className="py-24 px-6 md:px-12 lg:px-24">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div>
            <h2 className="text-3xl font-bold tracking-tight mb-2">{ui.resources.title}</h2>
            <p className="text-neutral-500">{ui.resources.subtitle}</p>
          </div>
          <div className="text-right hidden md:block">
            <p className="text-sm text-neutral-400">{ui.resources.note}</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {resources.map((res, idx) => (
            <div 
              key={idx} 
              className="group p-6 border border-neutral-200 hover:border-black transition-colors duration-300 flex flex-col h-full bg-white"
            >
              <div className="mb-6 text-neutral-400 group-hover:text-black transition-colors">
                {getIcon(res.type)}
              </div>
              <h3 className="text-lg font-medium mb-2 leading-tight min-h-[3rem]">
                {res.title}
              </h3>
              <p className="text-sm text-neutral-500 font-light mt-auto">
                {res.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};