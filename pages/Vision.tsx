import React from 'react';
import AISmartSection from '../components/AISmartSection';

const Vision: React.FC = () => {
  return (
    <div className="space-y-8">
      <div className="bg-orange-50 dark:bg-orange-900/20 p-8 md:p-12 rounded-3xl text-center">
         <span className="uppercase tracking-widest text-primary font-bold text-sm">Our Future</span>
         <h1 className="text-3xl md:text-5xl font-bold text-gray-900 dark:text-white mt-2 mb-6">Development Vision</h1>
         <div className="max-w-3xl mx-auto">
            <AISmartSection 
              title="Development Vision" 
              defaultContentKey="Development Vision"
              className="bg-transparent shadow-none border-0"
            />
         </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="bg-white dark:bg-slate-800 p-8 rounded-xl border-l-4 border-primary shadow-sm">
           <h2 className="text-2xl font-bold text-gray-800 dark:text-white mb-4">We're Hiring</h2>
           <AISmartSection 
              title="Careers at Sunrise" 
              defaultContentKey="We're Hiring"
              className="shadow-none border-0 p-0"
            />
           <button className="mt-6 text-primary font-bold hover:underline">View Open Positions &rarr;</button>
        </div>

        <div className="bg-white dark:bg-slate-800 p-8 rounded-xl border-l-4 border-secondary shadow-sm">
           <h2 className="text-2xl font-bold text-gray-800 dark:text-white mb-4">Student & Parent Handbook</h2>
           <AISmartSection 
              title="Handbook" 
              defaultContentKey="Handbook"
              className="shadow-none border-0 p-0"
            />
           <button className="mt-6 text-secondary dark:text-blue-400 font-bold hover:underline">Download PDF &rarr;</button>
        </div>
      </div>
    </div>
  );
};

export default Vision;
