import React from 'react';
import { Search, Users, TrendingUp, Package, ArrowRight } from 'lucide-react';

const BuyerPortal = ({ language }) => {
  const isEn = language === 'en';

  return (
    <div className="max-w-7xl mx-auto px-6 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-white mb-2">
          {isEn ? "Buyer Demand Radar" : "కొనుగోలుదారుల డిమాండ్ రాడార్"}
        </h1>
        <p className="text-gray-400">
          {isEn ? "Post future requirements and AI will match you with FPOs and farmer groups." : "భవిష్యత్ అవసరాలను పోస్ట్ చేయండి, AI మిమ్మల్ని రైతులతో మ్యాచ్ చేస్తుంది."}
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-1 space-y-6">
          <div className="glass-panel p-6 rounded-xl">
            <h3 className="font-bold text-white mb-4 text-lg">Post Demand</h3>
            <form className="space-y-4">
              <div>
                <label className="block text-sm text-gray-400 mb-1">Crop Type</label>
                <select className="w-full bg-black/50 border border-gray-700 rounded-lg px-4 py-2 text-white outline-none focus:border-neon-green">
                  <option>Banana (Grand Naine)</option>
                  <option>Tomato</option>
                  <option>Chilli (Teja)</option>
                </select>
              </div>
              <div>
                <label className="block text-sm text-gray-400 mb-1">Quantity Required (Tons)</label>
                <input type="number" className="w-full bg-black/50 border border-gray-700 rounded-lg px-4 py-2 text-white outline-none focus:border-neon-green" placeholder="e.g., 50" />
              </div>
              <div>
                <label className="block text-sm text-gray-400 mb-1">Expected Date</label>
                <input type="month" className="w-full bg-black/50 border border-gray-700 rounded-lg px-4 py-2 text-white outline-none focus:border-neon-green" />
              </div>
              <button type="button" className="w-full py-3 bg-neon-green text-black font-bold rounded-lg hover:shadow-[0_0_20px_rgba(57,255,20,0.4)] transition-all">
                Broadcast Demand
              </button>
            </form>
          </div>
        </div>

        <div className="lg:col-span-2">
          <div className="glass-panel p-6 rounded-xl h-full">
            <h3 className="font-bold text-white mb-6 text-lg flex items-center">
              <Users className="mr-2 text-emerald-400" /> AI Matched FPOs (Ready to Harvest)
            </h3>

            <div className="space-y-4">
              {/* Match 1 */}
              <div className="p-5 border border-gray-800 rounded-xl bg-gradient-to-r from-gray-900/50 to-black hover:border-emerald-500/50 transition-all cursor-pointer group">
                <div className="flex justify-between items-start mb-3">
                  <div>
                    <h4 className="text-white font-bold text-lg">Sri Venkateswara FPO</h4>
                    <p className="text-sm text-gray-400">Kadapa District • 45 km away</p>
                  </div>
                  <div className="bg-emerald-500/20 text-emerald-400 text-xs px-3 py-1 rounded-full font-medium border border-emerald-500/30">
                    98% Match
                  </div>
                </div>
                
                <div className="flex items-center space-x-6 text-sm mb-4">
                  <div>
                    <span className="text-gray-500 block text-xs">Available Volume</span>
                    <span className="text-white font-medium flex items-center"><Package size={14} className="mr-1 text-neon-green"/> 120 Tons</span>
                  </div>
                  <div>
                    <span className="text-gray-500 block text-xs">Harvest Date</span>
                    <span className="text-white font-medium">Aug 15 - Aug 20</span>
                  </div>
                </div>

                <div className="flex justify-between items-center border-t border-gray-800 pt-3">
                  <div className="text-xs text-gray-400">AI Note: FPO is using our smart sorting system.</div>
                  <button className="text-neon-green text-sm font-medium flex items-center group-hover:underline">
                    View Details <ArrowRight size={14} className="ml-1" />
                  </button>
                </div>
              </div>

              {/* Match 2 */}
              <div className="p-5 border border-gray-800 rounded-xl bg-gradient-to-r from-gray-900/50 to-black hover:border-emerald-500/50 transition-all cursor-pointer group">
                <div className="flex justify-between items-start mb-3">
                  <div>
                    <h4 className="text-white font-bold text-lg">Rayalaseema Farmers Group</h4>
                    <p className="text-sm text-gray-400">Anantapur District • 110 km away</p>
                  </div>
                  <div className="bg-emerald-500/20 text-emerald-400 text-xs px-3 py-1 rounded-full font-medium border border-emerald-500/30">
                    85% Match
                  </div>
                </div>
                
                <div className="flex items-center space-x-6 text-sm mb-4">
                  <div>
                    <span className="text-gray-500 block text-xs">Available Volume</span>
                    <span className="text-white font-medium flex items-center"><Package size={14} className="mr-1 text-neon-green"/> 45 Tons</span>
                  </div>
                  <div>
                    <span className="text-gray-500 block text-xs">Harvest Date</span>
                    <span className="text-white font-medium">Aug 10</span>
                  </div>
                </div>
              </div>

            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BuyerPortal;
