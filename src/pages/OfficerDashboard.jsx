import React from 'react';
import { Activity, Map as MapIcon, Database, AlertCircle, BarChart3, WifiOff } from 'lucide-react';
import { motion } from 'framer-motion';

const OfficerDashboard = ({ language }) => {
  const isEn = language === 'en';

  return (
    <div className="max-w-7xl mx-auto px-6 py-8">
      <div className="flex justify-between items-center mb-8">
        <div>
          <div className="flex items-center space-x-3 mb-2">
            <h1 className="text-3xl font-bold text-white uppercase tracking-wider">
              {isEn ? "Command Center" : "కమాండ్ సెంటర్"}
            </h1>
            <span className="px-2 py-1 bg-emerald-500/20 text-emerald-400 text-xs rounded border border-emerald-500/30">LEVEL 4 ADMIN</span>
          </div>
          <p className="text-gray-400">{isEn ? "Andhra Pradesh State Dashboard • Live Feed" : "ఆంధ్రప్రదేశ్ రాష్ట్ర డాష్‌బోర్డ్ • లైవ్ ఫీడ్"}</p>
        </div>
        <div className="flex space-x-4">
          <div className="glass-panel px-4 py-2 rounded-lg flex items-center space-x-2">
            <div className="w-2 h-2 rounded-full bg-neon-green animate-pulse" />
            <span className="text-sm font-medium text-gray-300">Live Sync</span>
          </div>
        </div>
      </div>

      {/* Top Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
        {[
          { label: "Active Nodes", value: "14,203", color: "text-neon-green" },
          { label: "Risk Alerts", value: "24", color: "text-neon-red" },
          { label: "Mandi Load", value: "82%", color: "text-neon-yellow" },
          { label: "AI Predictions", value: "1.2M", color: "text-blue-400" }
        ].map((stat, i) => (
          <div key={i} className="glass-panel p-4 rounded-xl border border-gray-800">
            <p className="text-sm text-gray-500 uppercase mb-1">{stat.label}</p>
            <p className={`text-2xl font-bold ${stat.color}`}>{stat.value}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Map Visualization Area */}
        <div className="lg:col-span-2 glass-panel p-0 rounded-xl overflow-hidden relative border border-gray-800 h-[500px]">
          <div className="absolute top-4 left-4 z-10 glass-panel p-3 rounded-lg backdrop-blur-md bg-black/60">
            <h3 className="text-white font-bold mb-2 flex items-center"><MapIcon size={16} className="mr-2" /> Digital Twin</h3>
            <div className="space-y-2 text-sm">
              <div className="flex items-center space-x-2"><span className="w-3 h-3 rounded-full bg-neon-red"></span><span className="text-gray-300">High Oversupply</span></div>
              <div className="flex items-center space-x-2"><span className="w-3 h-3 rounded-full bg-neon-yellow"></span><span className="text-gray-300">Moderate</span></div>
              <div className="flex items-center space-x-2"><span className="w-3 h-3 rounded-full bg-neon-green"></span><span className="text-gray-300">Stable</span></div>
            </div>
          </div>
          
          {/* Mock Map Background */}
          <div className="w-full h-full bg-[#0a0f18] relative overflow-hidden flex items-center justify-center">
            {/* Grid lines */}
            <div className="absolute inset-0" style={{ backgroundImage: 'linear-gradient(#1f2937 1px, transparent 1px), linear-gradient(90deg, #1f2937 1px, transparent 1px)', backgroundSize: '40px 40px', opacity: 0.2 }}></div>
            
            {/* Map Nodes Simulation */}
            <motion.div className="absolute top-[30%] left-[40%] w-32 h-32 rounded-full bg-neon-red/20 blur-xl animate-pulse" />
            <div className="absolute top-[30%] left-[40%] w-4 h-4 rounded-full bg-neon-red shadow-[0_0_20px_#FF003C] flex items-center justify-center">
              <div className="absolute w-12 h-12 rounded-full border border-neon-red animate-ping" />
            </div>
            
            <motion.div className="absolute top-[60%] left-[30%] w-24 h-24 rounded-full bg-neon-green/20 blur-xl animate-pulse" />
            <div className="absolute top-[60%] left-[30%] w-3 h-3 rounded-full bg-neon-green shadow-[0_0_15px_#39FF14]" />

            <motion.div className="absolute top-[40%] left-[60%] w-28 h-28 rounded-full bg-neon-yellow/20 blur-xl animate-pulse" />
            <div className="absolute top-[40%] left-[60%] w-3 h-3 rounded-full bg-neon-yellow shadow-[0_0_15px_#FFFF00]" />

            {/* Shockwave visual */}
            <svg className="absolute inset-0 w-full h-full pointer-events-none">
              <path d="M 40% 30% Q 50% 35% 60% 40%" stroke="#FF003C" strokeWidth="2" strokeDasharray="5,5" fill="none" className="opacity-50" />
            </svg>
          </div>
        </div>

        {/* Right Panel - AI Intelligence */}
        <div className="space-y-6">
          {/* Emergency Alert */}
          <div className="glass-panel p-5 rounded-xl border border-neon-red/50 bg-red-950/20">
            <div className="flex items-start space-x-3">
              <AlertCircle className="text-neon-red mt-1 flex-shrink-0" />
              <div>
                <h4 className="text-neon-red font-bold mb-1">AI Shockwave Prediction</h4>
                <p className="text-sm text-gray-300 mb-3">
                  "If Anantapur banana prices crash next week, Kadapa prices may fall by 15% within 15 days due to market overflow."
                </p>
                <button className="text-xs px-3 py-1 bg-neon-red/20 text-neon-red rounded border border-neon-red/50 hover:bg-neon-red/30 transition">
                  Issue District Advisory
                </button>
              </div>
            </div>
          </div>

          <div className="glass-panel p-5 rounded-xl border border-gray-800">
            <h3 className="font-bold text-white mb-4 flex items-center"><BarChart3 size={18} className="mr-2" /> Dynamic Crop Quota</h3>
            <div className="space-y-4">
              <div>
                <div className="flex justify-between text-sm mb-1">
                  <span className="text-gray-300">Mandal: Rayachoty (Tomato)</span>
                  <span className="text-gray-400">92% of Safe Limit</span>
                </div>
                <div className="w-full bg-gray-800 rounded-full h-2">
                  <div className="bg-neon-yellow h-2 rounded-full" style={{width: '92%'}}></div>
                </div>
              </div>
              <div>
                <div className="flex justify-between text-sm mb-1">
                  <span className="text-gray-300">Mandal: Giddalur (Chilli)</span>
                  <span className="text-red-400">115% - OVER QUOTA</span>
                </div>
                <div className="w-full bg-gray-800 rounded-full h-2">
                  <div className="bg-neon-red h-2 rounded-full" style={{width: '100%'}}></div>
                </div>
              </div>
            </div>
          </div>

          <div className="glass-panel p-5 rounded-xl border border-gray-800">
            <h3 className="font-bold text-white mb-3 flex items-center"><WifiOff size={18} className="mr-2" /> Offline Sync Status</h3>
            <div className="flex items-center justify-between p-3 bg-black/40 rounded-lg">
              <div>
                <p className="text-sm text-white">Rural Resilience Mode</p>
                <p className="text-xs text-gray-500">Last sync: 2 mins ago</p>
              </div>
              <div className="w-8 h-8 rounded-full bg-emerald-500/20 flex items-center justify-center">
                <Database size={14} className="text-emerald-400" />
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default OfficerDashboard;
