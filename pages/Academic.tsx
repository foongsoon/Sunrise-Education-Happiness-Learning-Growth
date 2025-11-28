import React from 'react';
import AISmartSection from '../components/AISmartSection';
import { Calendar as CalendarIcon } from 'lucide-react';

const Academic: React.FC = () => {
  return (
    <div className="space-y-12">
      <div className="relative rounded-2xl overflow-hidden bg-gradient-to-r from-blue-900 to-slate-900 text-white p-8 md:p-12">
        <div className="relative z-10 max-w-2xl">
          <h1 className="text-3xl md:text-5xl font-bold mb-6">Academic Excellence</h1>
          <p className="text-blue-100 text-lg">
            Empowering students with the globally recognized Cambridge IGCSE curriculum.
          </p>
        </div>
        <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full blur-3xl -mr-16 -mt-16"></div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-8">
          <AISmartSection 
            title="Cambridge IGCSE Syllabus" 
            defaultContentKey="Cambridge IGCSE Syllabus"
          />
          <AISmartSection 
            title="Curriculum Activities" 
            defaultContentKey="Curriculum Activities"
          />
        </div>

        <div className="space-y-6">
          <div className="bg-white dark:bg-slate-800 p-6 rounded-xl shadow-sm border border-gray-100 dark:border-slate-700">
             <div className="flex items-center gap-2 mb-4 text-primary font-bold">
                <CalendarIcon className="w-5 h-5" />
                <h2>Academic Calendar</h2>
             </div>
             <AISmartSection 
                title="Calendar" 
                defaultContentKey="Calendar"
                className="border-0 shadow-none p-0"
              />
              <div className="mt-6 space-y-4">
                {[
                  { date: 'OCT 25', event: 'Science Fair 2024' },
                  { date: 'NOV 10', event: 'Mid-Term Exams' },
                  { date: 'DEC 15', event: 'Winter Break Begins' },
                ].map((item, idx) => (
                  <div key={idx} className="flex gap-4 items-center">
                    <div className="bg-gray-100 dark:bg-slate-700 rounded-lg p-2 text-center w-16">
                      <div className="text-xs text-gray-500 dark:text-gray-400 font-bold">{item.date.split(' ')[0]}</div>
                      <div className="text-lg font-bold text-gray-800 dark:text-white">{item.date.split(' ')[1]}</div>
                    </div>
                    <div className="text-sm font-medium text-gray-700 dark:text-gray-200">{item.event}</div>
                  </div>
                ))}
              </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Academic;
