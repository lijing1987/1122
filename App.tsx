import React from 'react';
import { Hero } from './components/Hero';
import { Curriculum } from './components/Curriculum';
import { Grading } from './components/Grading';
import { Resources } from './components/Resources';
import { Footer } from './components/Footer';
import { LanguageProvider, useLanguage } from './LanguageContext';

const MainApp: React.FC = () => {
  const { toggleLanguage, language } = useLanguage();
  
  return (
    <div className="min-h-screen bg-[#fcfcfc] text-neutral-900 selection:bg-black selection:text-white">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 w-full z-50 px-6 py-6 md:px-12 flex justify-between items-center pointer-events-none mix-blend-difference text-white">
         <div className="font-bold tracking-tight text-lg pointer-events-auto cursor-default">
            WH.VISUAL
         </div>
         
         <div className="flex items-center gap-6 pointer-events-auto">
             <div className="hidden md:block text-xs tracking-widest font-mono">
                SYLLABUS 2025
             </div>
             <button 
               onClick={toggleLanguage}
               className="text-xs font-bold border border-white/40 px-3 py-1 rounded-full hover:bg-white hover:text-black transition-colors"
             >
               {language === 'zh' ? 'EN' : '中'}
             </button>
         </div>
      </nav>

      <main>
        <Hero />
        <Curriculum />
        <Grading />
        <Resources />
      </main>

      <Footer />
    </div>
  );
};

const App: React.FC = () => {
  return (
    <LanguageProvider>
      <MainApp />
    </LanguageProvider>
  );
};

export default App;