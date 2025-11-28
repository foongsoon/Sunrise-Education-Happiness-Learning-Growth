import React from 'react';
import AISmartSection from '../components/AISmartSection';

const Blogger: React.FC = () => {
  return (
    <div className="space-y-8">
      <div className="bg-white dark:bg-slate-800 rounded-2xl overflow-hidden shadow-lg border border-gray-100 dark:border-slate-700">
        <img 
          src="https://picsum.photos/1200/400" 
          alt="School Activities" 
          className="w-full h-64 object-cover"
        />
        <div className="p-8">
          <div className="flex items-center gap-2 text-sm text-primary font-bold mb-3">
             <span className="bg-primary/10 px-2 py-1 rounded">FEATURED</span>
             <span className="text-gray-400">•</span>
             <span>October 24, 2023</span>
          </div>
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
            Welcome to Sunrise Education
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-300 leading-relaxed mb-6">
            A place where happiness meets learning. Explore our latest updates, student achievements, and the vibrant life at our campuses.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {[1, 2, 3, 4].map((item) => (
          <div key={item} className="bg-white dark:bg-slate-800 p-6 rounded-xl shadow-sm border border-gray-100 dark:border-slate-700 hover:shadow-md transition-shadow">
            <div className="h-40 bg-gray-200 dark:bg-slate-700 rounded-lg mb-4 overflow-hidden">
               <img src={`https://picsum.photos/400/200?random=${item}`} alt="Post thumbnail" className="w-full h-full object-cover" />
            </div>
            <span className="text-xs font-semibold text-blue-500 uppercase tracking-wider">School Life</span>
            <h3 className="text-xl font-bold mt-2 mb-2 text-gray-800 dark:text-white">Celebrating Student Success in Science Fair</h3>
            <p className="text-gray-500 dark:text-gray-400 text-sm line-clamp-3">
              Our students showcased incredible innovation at the annual science fair. From robotics to environmental solutions, the creativity on display was truly inspiring...
            </p>
            <button className="mt-4 text-primary font-medium text-sm hover:underline">Read more →</button>
          </div>
        ))}
      </div>

      <AISmartSection 
        title="Principal's Diary" 
        context="Sunrise Education Principal blog posts"
        className="mt-8"
      />
    </div>
  );
};

export default Blogger;
