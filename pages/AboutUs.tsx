import React from 'react';
import AISmartSection from '../components/AISmartSection';

const MessageCard: React.FC<{ title: string; defaultKey: string; author: string }> = ({ title, defaultKey, author }) => (
  <div className="bg-white dark:bg-slate-800 p-8 rounded-xl shadow-lg border border-gray-100 dark:border-slate-700 relative overflow-hidden">
    <div className="absolute top-0 left-0 w-2 h-full bg-primary"></div>
    <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">{title}</h3>
    <div className="mb-4 text-sm text-primary font-semibold">{author}</div>
    <AISmartSection 
      title={title}
      defaultContentKey={defaultKey}
      className="p-0 border-0 shadow-none bg-transparent"
    />
  </div>
);

const AboutUs: React.FC = () => {
  return (
    <div className="space-y-12">
      <div className="text-center">
        <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">About Sunrise Education</h1>
        <p className="text-gray-500 dark:text-gray-400">Building a legacy of excellence and happiness since our founding.</p>
      </div>

      <div className="grid grid-cols-1 gap-8">
        <AISmartSection 
          title="About Sunrise" 
          defaultContentKey="About Sunrise"
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <MessageCard 
          title="Principal's Message" 
          defaultKey="Principal's Message" 
          author="The Principal"
        />
        <MessageCard 
          title="Chairman's Message" 
          defaultKey="Chairman's Message"
          author="The Chairman" 
        />
        <MessageCard 
          title="Founder's Message" 
          defaultKey="Founder's Message"
          author="The Founder" 
        />
      </div>

      <div className="bg-blue-600 rounded-xl p-8 text-white text-center">
        <h2 className="text-2xl font-bold mb-4">Connect with us on Facebook</h2>
        <p className="mb-6 opacity-90">Stay updated with our latest events, photos, and community news.</p>
        <div className="flex justify-center gap-4">
          <a href="https://www.facebook.com/SunriseResourceCentre" target="_blank" rel="noreferrer" className="bg-white text-blue-600 px-6 py-2 rounded-full font-bold hover:bg-gray-100">
            Klang Botanik
          </a>
          <a href="https://www.facebook.com/SunriseRawang" target="_blank" rel="noreferrer" className="bg-white text-blue-600 px-6 py-2 rounded-full font-bold hover:bg-gray-100">
            Rawang
          </a>
        </div>
      </div>
    </div>
  );
};

export default AboutUs;
