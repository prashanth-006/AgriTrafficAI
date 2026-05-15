import React from 'react';
import { Map, Leaf, FileCheck, Star, ShieldCheck } from 'lucide-react';

const FarmLeasing = ({ language }) => {
  const isEn = language === 'en';

  return (
    <div className="max-w-7xl mx-auto px-6 py-8">
      <div className="flex flex-col md:flex-row justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold text-white mb-2 flex items-center">
            <Map className="mr-3 text-neon-green" />
            {isEn ? "AgriLand Exchange" : "అగ్రిల్యాండ్ ఎక్స్ఛేంజ్"}
          </h1>
          <p className="text-gray-400">
            {isEn ? "Smart Farm Leasing Marketplace" : "స్మార్ట్ ఫార్మ్ లీజింగ్ మార్కెట్‌ప్లేస్"}
          </p>
        </div>
        <div className="mt-4 md:mt-0 flex space-x-4">
          <button className="px-6 py-2 bg-white/5 border border-white/10 rounded-lg text-white hover:bg-white/10 transition">
            {isEn ? "List Land" : "భూమిని జాబితా చేయండి"}
          </button>
          <button className="px-6 py-2 bg-gradient-to-r from-neon-green to-emerald-600 rounded-lg text-black font-bold hover:shadow-[0_0_20px_rgba(57,255,20,0.3)] transition">
            {isEn ? "Find Land" : "భూమిని వెతకండి"}
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Filter Sidebar */}
        <div className="glass-panel p-6 rounded-xl h-fit">
          <h3 className="font-bold text-white mb-4">Filters</h3>
          <div className="space-y-4">
            <div>
              <label className="text-sm text-gray-400 block mb-2">Location</label>
              <select className="w-full bg-black/50 border border-gray-700 rounded-lg px-3 py-2 text-white">
                <option>All Districts</option>
                <option>Anantapur</option>
                <option>Kadapa</option>
              </select>
            </div>
            <div>
              <label className="text-sm text-gray-400 block mb-2">Size (Acres)</label>
              <input type="range" min="1" max="50" className="w-full accent-neon-green" />
              <div className="flex justify-between text-xs text-gray-500 mt-1">
                <span>1 Acre</span>
                <span>50+ Acres</span>
              </div>
            </div>
            <div>
              <label className="text-sm text-gray-400 block mb-2">Water Source</label>
              <div className="space-y-2">
                <label className="flex items-center space-x-2 text-sm text-gray-300">
                  <input type="checkbox" className="rounded bg-black border-gray-700 text-neon-green focus:ring-neon-green" defaultChecked />
                  <span>Borewell</span>
                </label>
                <label className="flex items-center space-x-2 text-sm text-gray-300">
                  <input type="checkbox" className="rounded bg-black border-gray-700 text-neon-green focus:ring-neon-green" />
                  <span>Canal</span>
                </label>
              </div>
            </div>
          </div>
        </div>

        {/* Listings */}
        <div className="md:col-span-2 space-y-6">
          {/* Listing 1 */}
          <div className="glass-panel p-6 rounded-xl flex flex-col sm:flex-row gap-6 hover:border-emerald-500/50 transition-all cursor-pointer">
            <div className="w-full sm:w-48 h-32 bg-gray-800 rounded-lg overflow-hidden relative flex-shrink-0">
              <div className="absolute top-2 left-2 bg-black/60 backdrop-blur text-xs px-2 py-1 rounded text-white flex items-center">
                <ShieldCheck size={12} className="text-neon-green mr-1" /> AI Verified
              </div>
              <img src="https://images.unsplash.com/photo-1500382017468-9049fed747ef?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60" alt="Farm land" className="w-full h-full object-cover opacity-70" />
            </div>
            <div className="flex-grow flex flex-col justify-between">
              <div>
                <div className="flex justify-between items-start mb-1">
                  <h3 className="text-xl font-bold text-white">5 Acres Red Soil with Borewell</h3>
                  <span className="text-neon-green font-bold text-lg">₹25,000<span className="text-sm text-gray-400 font-normal">/yr</span></span>
                </div>
                <p className="text-sm text-gray-400 mb-3">Tadipatri Mandal, Anantapur District</p>
                <div className="flex gap-3 text-sm">
                  <span className="bg-gray-800 px-2 py-1 rounded text-gray-300 flex items-center"><Leaf size={14} className="mr-1 text-emerald-400" /> Groundnut Suitable</span>
                  <span className="bg-gray-800 px-2 py-1 rounded text-gray-300 flex items-center"><Star size={14} className="mr-1 text-yellow-400" /> 4.8 Owner Rating</span>
                </div>
              </div>
              <div className="flex justify-between items-center mt-4 pt-4 border-t border-gray-800">
                <div className="text-sm text-gray-400 flex items-center">
                  <FileCheck size={16} className="mr-1" /> Smart Contract Ready
                </div>
                <button className="text-neon-green font-medium text-sm hover:underline">Contact Owner</button>
              </div>
            </div>
          </div>

          {/* Listing 2 */}
          <div className="glass-panel p-6 rounded-xl flex flex-col sm:flex-row gap-6 hover:border-emerald-500/50 transition-all cursor-pointer">
            <div className="w-full sm:w-48 h-32 bg-gray-800 rounded-lg overflow-hidden relative flex-shrink-0">
              <img src="https://images.unsplash.com/photo-1592982537447-6f2a6a0c5c13?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60" alt="Farm land" className="w-full h-full object-cover opacity-70" />
            </div>
            <div className="flex-grow flex flex-col justify-between">
              <div>
                <div className="flex justify-between items-start mb-1">
                  <h3 className="text-xl font-bold text-white">12 Acres with Drip Irrigation</h3>
                  <span className="text-neon-green font-bold text-lg">₹40,000<span className="text-sm text-gray-400 font-normal">/yr</span></span>
                </div>
                <p className="text-sm text-gray-400 mb-3">Pulivendula, Kadapa District</p>
                <div className="flex gap-3 text-sm">
                  <span className="bg-gray-800 px-2 py-1 rounded text-gray-300 flex items-center"><Leaf size={14} className="mr-1 text-emerald-400" /> Banana/Papaya</span>
                </div>
              </div>
              <div className="flex justify-between items-center mt-4 pt-4 border-t border-gray-800">
                <div className="text-sm text-gray-400 flex items-center">
                  <FileCheck size={16} className="mr-1" /> Revenue Sharing Option Available
                </div>
                <button className="text-neon-green font-medium text-sm hover:underline">Contact Owner</button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FarmLeasing;
