import React from 'react';
import { Layout, Globe } from 'lucide-react';

const Header: React.FC = () => {
  return (
    <header className="fixed top-0 left-0 right-0 bg-white/80 backdrop-blur-md border-b border-slate-200 z-50">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <Globe className="w-6 h-6 text-indigo-600" />
          <span className="font-bold text-lg text-slate-800 tracking-tight">FirstWeb</span>
        </div>
        <nav className="flex items-center space-x-6">
          <a href="#" className="text-sm font-medium text-slate-600 hover:text-indigo-600 transition-colors">Home</a>
          <a href="#about" className="text-sm font-medium text-slate-600 hover:text-indigo-600 transition-colors">About</a>
          <div className="h-4 w-px bg-slate-200"></div>
          <div className="flex items-center space-x-1 text-xs text-slate-400">
            <Layout className="w-3 h-3" />
            <span>v1.0.0</span>
          </div>
        </nav>
      </div>
    </header>
  );
};

export default Header;