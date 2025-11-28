import React, { useState } from 'react';
import { NavLink, Outlet, useLocation } from 'react-router-dom';
import { Menu, X, Sun, Moon, Globe, ChevronDown } from 'lucide-react';
import { MENUS } from '../constants';
import { Theme } from '../types';

const Layout: React.FC = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [theme, setTheme] = useState<Theme>('light');
  const location = useLocation();

  const toggleTheme = () => {
    const newTheme = theme === 'light' ? 'dark' : 'light';
    setTheme(newTheme);
    if (newTheme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  };

  const getPageTitle = () => {
    const current = MENUS.find(m => m.path === location.pathname);
    return current ? current.title : 'Sunrise Education';
  };

  return (
    <div className="min-h-screen flex flex-col md:flex-row bg-gray-50 dark:bg-slate-900 transition-colors duration-300">
      {/* Mobile Header */}
      <div className="md:hidden bg-white dark:bg-slate-800 shadow-md p-4 flex justify-between items-center sticky top-0 z-50">
        <div className="font-bold text-xl text-primary flex items-center gap-2">
           <span className="text-2xl">☀️</span> Sunrise
        </div>
        <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} className="text-gray-600 dark:text-gray-200">
          {isMobileMenuOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Sidebar Navigation */}
      <aside className={`
        fixed inset-y-0 left-0 z-40 w-64 bg-white dark:bg-slate-800 shadow-xl transform transition-transform duration-300 ease-in-out
        md:relative md:translate-x-0
        ${isMobileMenuOpen ? 'translate-x-0' : '-translate-x-full'}
      `}>
        <div className="p-6 border-b border-gray-100 dark:border-slate-700 flex flex-col items-center">
          <div className="w-16 h-16 bg-gradient-to-tr from-yellow-400 to-orange-500 rounded-full flex items-center justify-center text-3xl shadow-lg mb-3">
            ☀️
          </div>
          <h1 className="text-xl font-bold text-gray-800 dark:text-white">Sunrise Education</h1>
          <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">Happiness • Learning • Growth</p>
        </div>

        <nav className="p-4 space-y-1 overflow-y-auto h-[calc(100vh-200px)]">
          {MENUS.map((item) => (
            <div key={item.path} className="mb-2">
              <NavLink
                to={item.path}
                onClick={() => setIsMobileMenuOpen(false)}
                className={({ isActive }) => `
                  flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200
                  ${isActive 
                    ? 'bg-primary/10 text-primary font-semibold shadow-sm' 
                    : 'text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-slate-700'}
                `}
              >
                {item.icon}
                {item.title}
              </NavLink>
              
              {/* Sub-items preview (visual only) */}
              {item.subItems && location.pathname === item.path && (
                <div className="ml-11 mt-1 space-y-1">
                  {item.subItems.map((sub, idx) => (
                    <div key={idx} className="text-xs text-gray-400 dark:text-gray-500 truncate py-0.5">
                      • {sub}
                    </div>
                  ))}
                </div>
              )}
            </div>
          ))}
        </nav>
        
        {/* Settings Footer */}
        <div className="absolute bottom-0 w-full p-4 border-t border-gray-100 dark:border-slate-700 bg-white dark:bg-slate-800">
          <div className="flex justify-between items-center">
            <button onClick={toggleTheme} className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-slate-700 text-gray-600 dark:text-gray-300 transition-colors">
              {theme === 'light' ? <Moon className="w-5 h-5" /> : <Sun className="w-5 h-5" />}
            </button>
            <div className="flex items-center gap-1 text-sm text-gray-500 cursor-pointer hover:text-primary">
              <Globe className="w-4 h-4" />
              <span>EN</span>
              <ChevronDown className="w-3 h-3" />
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 h-screen overflow-y-auto bg-gray-50 dark:bg-slate-900 scroll-smooth">
         {/* Sticky Header for Desktop */}
        <header className="hidden md:flex justify-between items-center p-6 sticky top-0 z-30 bg-gray-50/90 dark:bg-slate-900/90 backdrop-blur-sm">
          <h2 className="text-2xl font-bold text-gray-800 dark:text-white">{getPageTitle()}</h2>
          <div className="flex gap-4">
             <button className="bg-primary text-white px-6 py-2 rounded-full shadow-lg hover:bg-orange-600 transition-transform active:scale-95 font-medium">
                Enroll Now
             </button>
          </div>
        </header>

        <div className="p-4 md:p-8 max-w-5xl mx-auto pb-24">
           <Outlet />
        </div>
      </main>
    </div>
  );
};

export default Layout;
