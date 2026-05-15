import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Leaf, Mic, Activity, Users, Map, Globe, Eye } from 'lucide-react';
import { motion } from 'framer-motion';

const Navbar = ({ language, toggleLanguage }) => {
  const location = useLocation();
  
  const navItems = [
    { name: language === 'en' ? 'Farmer' : 'రైతు', path: '/farmer', icon: Leaf },
    { name: language === 'en' ? 'Officer' : 'అధికారి', path: '/officer', icon: Activity },
    { name: language === 'en' ? 'Buyer/FPO' : 'కొనుగోలుదారు', path: '/buyer', icon: Users },
    { name: language === 'en' ? 'Leasing' : 'కౌలు', path: '/leasing', icon: Map },
    { name: language === 'en' ? 'AR Preview' : 'AR ప్రివ్యూ', path: '/ar-crop-preview', icon: Eye },
  ];

  return (
    <nav className="sticky top-0 z-50 glass-panel border-x-0 border-t-0 rounded-none px-6 py-4">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <Link to="/" className="flex items-center space-x-2 group">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-neon-green to-emerald-600 flex items-center justify-center group-hover:shadow-[0_0_20px_rgba(57,255,20,0.4)] transition-all">
            <Activity className="text-black" size={24} />
          </div>
          <span className="text-2xl font-bold tracking-tight">
            Agri<span className="text-gradient">Traffic</span> AI
          </span>
        </Link>

        <div className="hidden md:flex items-center space-x-1">
          {navItems.map((item) => {
            const isActive = location.pathname === item.path;
            const Icon = item.icon;
            return (
              <Link
                key={item.path}
                to={item.path}
                className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-all ${
                  isActive 
                    ? 'bg-white/10 text-neon-green shadow-[inset_0_-2px_0_rgba(57,255,20,1)]' 
                    : 'text-gray-300 hover:text-white hover:bg-white/5'
                }`}
              >
                <Icon size={18} />
                <span className="font-medium">{item.name}</span>
              </Link>
            );
          })}
        </div>

        <div className="flex items-center space-x-4">
          <button 
            onClick={toggleLanguage}
            className="flex items-center space-x-2 px-3 py-1.5 rounded-full border border-gray-600 hover:border-neon-green hover:text-neon-green transition-colors text-sm font-medium"
          >
            <Globe size={16} />
            <span>{language === 'en' ? 'తెలుగు' : 'English'}</span>
          </button>
          
          <Link to="/ai-assistant" className="hidden sm:flex items-center space-x-2 px-4 py-2 rounded-lg bg-gradient-to-r from-emerald-500/20 to-teal-500/20 border border-emerald-500/50 hover:bg-emerald-500/30 transition-all text-emerald-400">
            <Mic size={18} />
            <span className="font-medium">{language === 'en' ? 'Rythu Mitra AI' : 'రైతు మిత్ర AI'}</span>
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
