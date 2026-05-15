import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Activity, ShieldAlert, TrendingUp, Cpu } from 'lucide-react';
import { Link } from 'react-router-dom';

const LandingPage = ({ language }) => {
  const content = {
    en: {
      title1: "World's First AI-Powered",
      title2: "Crop Traffic Management",
      subtitle: "Preventing agricultural market crashes before they happen with predictive AI, real-time traffic signals, and rural market intelligence.",
      cta: "Launch AI Platform",
      features: [
        { icon: Activity, title: "Crop Traffic Signals", desc: "Real-time AI indicators for safe sowing." },
        { icon: ShieldAlert, title: "Crash Risk Detection", desc: "Predict oversupply before it hits the mandi." },
        { icon: Cpu, title: "Digital Twin Simulation", desc: "Visualize future market congestion." },
      ]
    },
    te: {
      title1: "ప్రపంచపు మొట్టమొదటి AI ఆధారిత",
      title2: "పంటల ట్రాఫిక్ నిర్వహణ",
      subtitle: "ప్రిడిక్టివ్ AI, రియల్ టైమ్ సిగ్నల్స్ మరియు రూరల్ మార్కెట్ ఇంటెలిజెన్స్ తో వ్యవసాయ మార్కెట్ క్రాష్ లను నివారించడం.",
      cta: "AI ప్లాట్‌ఫారమ్‌ను ప్రారంభించండి",
      features: [
        { icon: Activity, title: "పంటల ట్రాఫిక్ సిగ్నల్స్", desc: "సురక్షితమైన విత్తనాల కోసం రియల్-టైమ్ AI సూచికలు." },
        { icon: ShieldAlert, title: "క్రాష్ రిస్క్ డిటెక్షన్", desc: "మార్కెట్ కు చేరకముందే ఓవర్‌సప్లైని అంచనా వేయండి." },
        { icon: Cpu, title: "డిజిటల్ ట్విన్ సిమ్యులేషన్", desc: "భవిష్యత్ మార్కెట్ రద్దీని విజువలైజ్ చేయండి." },
      ]
    }
  };

  const t = content[language];

  return (
    <div className="min-h-[calc(100vh-76px)] flex flex-col justify-center">
      <div className="max-w-7xl mx-auto px-6 py-20 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        
        {/* Left Content */}
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="inline-flex items-center space-x-2 px-4 py-2 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 mb-8">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
            <span className="text-sm font-medium tracking-wide">SYSTEM ONLINE • AI ACTIVE</span>
          </div>
          
          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-6 leading-tight">
            {t.title1} <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-neon-green via-emerald-400 to-teal-500">
              {t.title2}
            </span>
          </h1>
          
          <p className="text-xl text-gray-400 mb-10 max-w-xl leading-relaxed">
            {t.subtitle}
          </p>
          
          <div className="flex flex-wrap gap-4">
            <Link to="/farmer" className="px-8 py-4 rounded-xl bg-gradient-to-r from-neon-green to-emerald-600 text-black font-bold text-lg hover:shadow-[0_0_30px_rgba(57,255,20,0.4)] transition-all flex items-center space-x-2">
              <span>{t.cta}</span>
              <ArrowRight size={20} />
            </Link>
            <button className="px-8 py-4 rounded-xl glass-panel text-white font-bold text-lg hover:bg-white/10 transition-all">
              Watch Demo
            </button>
          </div>
        </motion.div>

        {/* Right Visuals */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative h-[500px]"
        >
          {/* Traffic Signal Simulation */}
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="relative w-full max-w-md aspect-square rounded-full border border-gray-800 flex items-center justify-center">
              <div className="absolute inset-0 rounded-full border border-dashed border-gray-700 animate-[spin_20s_linear_infinite]" />
              
              <div className="glass-panel p-8 rounded-2xl w-full relative z-10 backdrop-blur-xl border border-white/10 shadow-[0_0_50px_rgba(0,0,0,0.5)]">
                <div className="flex justify-between items-center mb-6">
                  <h3 className="text-lg font-bold text-gray-300">Live Crop Traffic</h3>
                  <div className="flex space-x-1">
                    <span className="w-2 h-2 rounded-full bg-neon-red"></span>
                    <span className="w-2 h-2 rounded-full bg-neon-yellow"></span>
                    <span className="w-2 h-2 rounded-full bg-neon-green"></span>
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="bg-black/50 rounded-xl p-4 border border-neon-red/30 flex items-center justify-between">
                    <div>
                      <h4 className="text-white font-bold">Chilli (Guntur)</h4>
                      <p className="text-xs text-red-400">High Oversupply Risk</p>
                    </div>
                    <div className="w-12 h-12 rounded-full bg-red-500/20 flex items-center justify-center border border-neon-red shadow-[0_0_15px_rgba(255,0,60,0.5)]">
                      <ShieldAlert className="text-neon-red" size={24} />
                    </div>
                  </div>

                  <div className="bg-black/50 rounded-xl p-4 border border-neon-yellow/30 flex items-center justify-between">
                    <div>
                      <h4 className="text-white font-bold">Cotton (Warangal)</h4>
                      <p className="text-xs text-yellow-400">Moderate Risk</p>
                    </div>
                    <div className="w-12 h-12 rounded-full bg-yellow-500/20 flex items-center justify-center border border-neon-yellow shadow-[0_0_15px_rgba(255,255,0,0.3)]">
                      <Activity className="text-neon-yellow" size={24} />
                    </div>
                  </div>

                  <div className="bg-black/50 rounded-xl p-4 border border-neon-green/30 flex items-center justify-between">
                    <div>
                      <h4 className="text-white font-bold">Banana (Kadapa)</h4>
                      <p className="text-xs text-green-400">Safe Sowing Zone</p>
                    </div>
                    <div className="w-12 h-12 rounded-full bg-green-500/20 flex items-center justify-center border border-neon-green shadow-[0_0_15px_rgba(57,255,20,0.5)]">
                      <TrendingUp className="text-neon-green" size={24} />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Features Grid */}
      <div className="max-w-7xl mx-auto px-6 py-20 w-full">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {t.features.map((feature, idx) => {
            const Icon = feature.icon;
            return (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.2 }}
                className="glass-panel p-8 rounded-2xl glass-panel-hover"
              >
                <div className="w-12 h-12 rounded-lg bg-emerald-500/20 flex items-center justify-center mb-6">
                  <Icon className="text-emerald-400" size={24} />
                </div>
                <h3 className="text-xl font-bold text-white mb-3">{feature.title}</h3>
                <p className="text-gray-400">{feature.desc}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default LandingPage;
