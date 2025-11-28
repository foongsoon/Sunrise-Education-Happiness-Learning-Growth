import React from 'react';
import AISmartSection from '../components/AISmartSection';
import { Heart, Book, Target, ShieldCheck } from 'lucide-react';

const Home: React.FC = () => {
  return (
    <div className="space-y-10">
      <div className="text-center max-w-3xl mx-auto mb-12">
        <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">A Holistic Journey</h1>
        <p className="text-xl text-gray-600 dark:text-gray-300">
          Where education goes beyond textbooks. We focus on the whole child.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="space-y-4">
          <div className="flex items-center gap-3">
             <div className="p-3 bg-red-100 dark:bg-red-900/30 text-red-500 rounded-lg">
               <Heart className="w-6 h-6" />
             </div>
             <h2 className="text-2xl font-bold text-gray-800 dark:text-white">Happiness Learning Growth</h2>
          </div>
          <AISmartSection 
            title="Happiness Learning Growth" 
            defaultContentKey="Happiness Learning Growth"
          />
        </div>

        <div className="space-y-4">
          <div className="flex items-center gap-3">
             <div className="p-3 bg-blue-100 dark:bg-blue-900/30 text-blue-500 rounded-lg">
               <Book className="w-6 h-6" />
             </div>
             <h2 className="text-2xl font-bold text-gray-800 dark:text-white">Sunrise Homeschooling</h2>
          </div>
          <AISmartSection 
            title="Sunrise Homeschooling" 
            defaultContentKey="Sunrise Homeschooling"
          />
        </div>

        <div className="space-y-4">
           <div className="flex items-center gap-3">
             <div className="p-3 bg-green-100 dark:bg-green-900/30 text-green-500 rounded-lg">
               <Target className="w-6 h-6" />
             </div>
             <h2 className="text-2xl font-bold text-gray-800 dark:text-white">Our Missions</h2>
          </div>
          <AISmartSection 
            title="Our Missions" 
            defaultContentKey="Our Missions"
          />
        </div>

        <div className="space-y-4">
          <div className="flex items-center gap-3">
             <div className="p-3 bg-purple-100 dark:bg-purple-900/30 text-purple-500 rounded-lg">
               <ShieldCheck className="w-6 h-6" />
             </div>
             <h2 className="text-2xl font-bold text-gray-800 dark:text-white">Our Responsibilities</h2>
          </div>
          <AISmartSection 
            title="Our responsibilities" 
            defaultContentKey="Our responsibilities"
          />
        </div>
      </div>
    </div>
  );
};

export default Home;
