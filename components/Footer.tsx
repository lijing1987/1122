import React from 'react';
import { useLanguage } from '../LanguageContext';

export const Footer: React.FC = () => {
  const { content } = useLanguage();
  const { footer } = content;

  return (
    <footer className="bg-black text-white py-12 px-6 border-t border-neutral-800">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
        <div>
          <h4 className="font-bold text-lg mb-1">{footer.dept}</h4>
          <p className="text-neutral-500 text-sm">{footer.copyright}</p>
        </div>
        <div className="text-sm text-neutral-500">
           <p>{footer.author}</p>
           <p>{footer.date}</p>
        </div>
      </div>
    </footer>
  );
};