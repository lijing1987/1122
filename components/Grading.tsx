import React from 'react';
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from 'recharts';
import { useLanguage } from '../LanguageContext';

const CustomTooltip = ({ active, payload }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-white p-4 border border-neutral-200 shadow-lg text-sm">
        <p className="font-bold mb-1">{payload[0].name}</p>
        <p className="text-neutral-500">{payload[0].payload.description}</p>
        <p className="text-black font-mono mt-2">{payload[0].value}%</p>
      </div>
    );
  }
  return null;
};

export const Grading: React.FC = () => {
  const { content } = useLanguage();
  const { grading, ui } = content;

  return (
    <section className="py-24 px-6 md:px-12 lg:px-24 bg-neutral-50 border-t border-b border-neutral-200">
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        
        <div>
          <h2 className="text-3xl font-bold tracking-tight mb-2">{ui.grading.title}</h2>
          <p className="text-neutral-500 mb-8">{ui.grading.subtitle}</p>
          
          <div className="space-y-6">
            <p className="text-lg font-light leading-relaxed text-neutral-800">
              {ui.grading.description}
            </p>
            
            <div className="bg-white p-6 border border-neutral-200">
               <h4 className="text-sm font-bold uppercase tracking-widest mb-4 text-neutral-400">{ui.grading.details}</h4>
               <ul className="space-y-4">
                 {grading.map((item, idx) => (
                   <li key={idx} className="flex items-center justify-between group">
                      <div className="flex items-center gap-3">
                        <span className="w-3 h-3 rounded-sm" style={{ backgroundColor: item.color }}></span>
                        <span className="font-medium text-neutral-700">{item.name}</span>
                      </div>
                      <div className="text-right">
                        <span className="font-mono font-bold text-lg">{item.value}%</span>
                        <p className="text-xs text-neutral-400">{item.description}</p>
                      </div>
                   </li>
                 ))}
               </ul>
            </div>
          </div>
        </div>

        <div className="h-[400px] w-full relative">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={grading}
                innerRadius={80}
                outerRadius={140}
                paddingAngle={2}
                dataKey="value"
                stroke="none"
              >
                {grading.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip content={<CustomTooltip />} />
            </PieChart>
          </ResponsiveContainer>
          
          {/* Center Text overlay */}
          <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
             <span className="text-4xl font-bold tracking-tighter">100%</span>
             <span className="text-xs uppercase tracking-widest text-neutral-400">{ui.grading.total}</span>
          </div>
        </div>

      </div>
    </section>
  );
};