import React from 'react';
import AISmartSection from '../components/AISmartSection';
import { ArrowRight } from 'lucide-react';

const Admissions: React.FC = () => {
  return (
    <div className="space-y-12">
      <div className="text-center space-y-4">
        <h1 className="text-4xl font-bold text-gray-900 dark:text-white">Join Our Community</h1>
        <p className="text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
          We are thrilled that you are considering Sunrise Education for your child's future. Here is how you can become part of our family.
        </p>
      </div>

      {/* Steps */}
      <div className="py-8">
        <h2 className="text-2xl font-bold text-center mb-10 dark:text-white">Enrollment - 5 Steps</h2>
        <div className="flex flex-col md:flex-row justify-between items-center gap-4 relative">
          <div className="absolute top-1/2 left-0 w-full h-1 bg-gray-200 dark:bg-slate-700 -z-10 hidden md:block"></div>
          
          {['Inquiry', 'Visit', 'Assessment', 'Interview', 'Welcome'].map((step, idx) => (
            <div key={idx} className="flex flex-col items-center bg-gray-50 dark:bg-slate-900 p-2 z-10">
              <div className="w-12 h-12 rounded-full bg-primary text-white flex items-center justify-center font-bold text-xl mb-2 shadow-lg">
                {idx + 1}
              </div>
              <span className="font-semibold text-gray-700 dark:text-gray-200">{step}</span>
            </div>
          ))}
        </div>
        <div className="mt-8 max-w-3xl mx-auto">
           <AISmartSection 
              title="Enrollment Process Detail" 
              defaultContentKey="Enrollment - 5 Steps"
            />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <AISmartSection 
          title="Admissions Policy" 
          defaultContentKey="Admissions"
        />
        <div className="bg-secondary text-white p-8 rounded-xl shadow-lg flex flex-col justify-center items-start">
           <h3 className="text-2xl font-bold mb-4">Visit Our Campuses</h3>
           <p className="mb-6 text-blue-100">
             Experience the vibrant atmosphere of Sunrise Education firsthand. Schedule a tour at Klang Botanik or Rawang today.
           </p>
           <button className="bg-white text-secondary px-6 py-3 rounded-lg font-bold hover:bg-gray-100 transition-colors flex items-center gap-2">
             Book a Tour <ArrowRight className="w-4 h-4" />
           </button>
        </div>
      </div>
    </div>
  );
};

export default Admissions;
