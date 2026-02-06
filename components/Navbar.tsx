
import React, { useState, useEffect } from 'react';

const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-slate-950/80 backdrop-blur-md border-b border-slate-800 py-3' : 'bg-transparent py-5'}`}>
      <div className="container mx-auto px-6 flex justify-between items-center">
        <div className="flex items-center space-x-2">
          <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center font-bold text-white text-xl">D</div>
          <span className="text-xl font-extrabold tracking-tight">Dreamer<span className="text-blue-500">Technoland</span></span>
        </div>
        
        <div className="hidden md:flex items-center space-x-8 text-sm font-medium">
          <a href="#services" className="hover:text-blue-400 transition-colors">Services</a>
          <a href="#benefits" className="hover:text-blue-400 transition-colors">Benefits</a>
          <a href="#tech" className="hover:text-blue-400 transition-colors">Technologies</a>
          <a href="#process" className="hover:text-blue-400 transition-colors">Process</a>
          <a href="#ai-assistant" className="hover:text-blue-400 transition-colors text-purple-400">AI Matcher</a>
        </div>

        <a href="#contact" className="bg-gradient-primary px-6 py-2.5 rounded-full text-sm font-bold glow-effect hover:scale-105 transition-transform">
          Start Hiring
        </a>
      </div>
    </nav>
  );
};

export default Navbar;
