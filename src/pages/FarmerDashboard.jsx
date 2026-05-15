import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { AlertTriangle, TrendingDown, Info, ShieldCheck, MapPin, X, ArrowRight, Database, Eye } from 'lucide-react';
import kadapaDataset from '../data/kadapa_dataset.json';

const FarmerDashboard = ({ language }) => {
  const isEn = language === 'en';
  const [showSimulation, setShowSimulation] = useState(false);
  const [simStep, setSimStep] = useState(0);
  const [liveMarketData, setLiveMarketData] = useState([]);
  const [isUsingLiveGovData, setIsUsingLiveGovData] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Attempt to fetch real AGMARKNET data from data.gov.in
    const fetchGovData = async () => {
      try {
        const apiKey = import.meta.env.VITE_DATAGOV_API_KEY;
        if (!apiKey || apiKey === 'YOUR_API_KEY_HERE') {
          throw new Error('No valid API key provided');
        }

        // Example resource ID for daily mandi prices on data.gov.in
        const res = await fetch(`https://api.data.gov.in/resource/9ef84268-d588-465a-a308-a864a43d0070?api-key=${apiKey}&format=json&limit=5`);
        if (!res.ok) throw new Error('API Request Failed');
        
        const data = await res.json();
        setLiveMarketData(data.records || []);
        setIsUsingLiveGovData(true);
      } catch (err) {
        console.log("Using Kadapa offline dataset because real government API key is missing or failed.", err);
        setIsUsingLiveGovData(false);
        // Load the exact YSR Kadapa dataset compiled from real AGMARKNET sources
        setLiveMarketData(kadapaDataset.slice(0, 5)); // Show top 5 recent prices
      } finally {
        setIsLoading(false);
      }
    };

    fetchGovData();
  }, []);

  const runSimulation = () => {
    setShowSimulation(true);
    setSimStep(0);
    setTimeout(() => setSimStep(1), 1500);
    setTimeout(() => setSimStep(2), 3000);
  };

  return (
    <div className="max-w-7xl mx-auto px-6 py-8 relative">
      <AnimatePresence>
        {showSimulation && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-6">
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="glass-panel w-full max-w-lg p-8 rounded-2xl relative"
            >
              <button 
                onClick={() => setShowSimulation(false)}
                className="absolute top-4 right-4 text-gray-400 hover:text-white"
              >
                <X size={24} />
              </button>
              
              <h2 className="text-2xl font-bold text-white mb-6 flex items-center">
                <Info className="text-indigo-400 mr-3" />
                {isEn ? "Crop What-If Simulator" : "క్రాప్ వాట్-ఇఫ్ సిమ్యులేటర్"}
              </h2>

              <div className="space-y-6">
                <div className="flex items-center space-x-4">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center ${simStep >= 0 ? 'bg-indigo-500 text-white' : 'bg-gray-800 text-gray-500'}`}>1</div>
                  <p className={simStep >= 0 ? 'text-white' : 'text-gray-500'}>Analyzing historical mandi volatility from AGMARKNET...</p>
                </div>
                
                <div className="flex items-center space-x-4">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center ${simStep >= 1 ? 'bg-indigo-500 text-white' : 'bg-gray-800 text-gray-500'}`}>2</div>
                  <p className={simStep >= 1 ? 'text-white' : 'text-gray-500'}>Scanning farmer sowing intentions in 50km radius...</p>
                </div>

                <div className="flex items-center space-x-4">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center ${simStep >= 2 ? 'bg-neon-green text-black font-bold' : 'bg-gray-800 text-gray-500'}`}>3</div>
                  <p className={simStep >= 2 ? 'text-neon-green font-medium' : 'text-gray-500'}>Simulation Complete</p>
                </div>
              </div>

              {simStep >= 2 && (
                <motion.div 
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mt-8 p-5 bg-gradient-to-r from-emerald-900/40 to-teal-900/40 border border-emerald-500/30 rounded-xl"
                >
                  <h4 className="text-emerald-400 font-bold mb-2">Simulated Outcome:</h4>
                  <p className="text-gray-300 text-sm mb-4">
                    If you plant Tomato instead of Banana on 5 acres, your crash risk drops from 82% to 24%. Expected profit increases by ₹1.2 Lakhs due to low local sowing intent.
                  </p>
                  <button onClick={() => setShowSimulation(false)} className="w-full py-2 bg-emerald-500 text-black font-bold rounded-lg hover:bg-emerald-400 transition-colors">
                    Apply This Strategy
                  </button>
                </motion.div>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
        <div>
          <h1 className="text-3xl font-bold text-white mb-2">
            {isEn ? "Crop Traffic Dashboard" : "పంటల ట్రాఫిక్ డాష్‌బోర్డ్"}
          </h1>
          <div className="flex items-center space-x-3 text-sm">
            <span className="text-gray-400">{isEn ? "Railway Kodur • 5 Acres • Irrigation" : "రైల్వే కోడూరు • 5 ఎకరాలు • నీటి పారుదల"}</span>
            <span className="text-gray-600">|</span>
            <span className={`flex items-center px-2 py-1 rounded ${isUsingLiveGovData ? 'bg-emerald-500/20 text-emerald-400' : 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/50'}`}>
              <Database size={12} className="mr-1" />
              {isUsingLiveGovData ? 'Live Govt Data Linked' : 'YSR Kadapa Local Dataset Active'}
            </span>
          </div>
        </div>
        <div className="glass-panel px-6 py-3 rounded-xl flex items-center space-x-3">
          <div className="w-10 h-10 rounded-full border-4 border-neon-red flex items-center justify-center shadow-[0_0_15px_rgba(255,0,60,0.5)]">
            <span className="text-neon-red font-bold">82</span>
          </div>
          <div>
            <p className="text-xs text-gray-400 uppercase tracking-wider">{isEn ? "Crash Risk Score" : "క్రాష్ రిస్క్ స్కోర్"}</p>
            <p className="text-neon-red font-bold">{isEn ? "HIGH RISK" : "అధిక ప్రమాదం"}</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Column - Main Action */}
        <div className="lg:col-span-2 space-y-8">
          
          {/* Real Government API Live Prices Widget */}
          <div className="glass-panel p-6 rounded-xl border border-gray-800">
            <h3 className="font-bold text-white mb-4 flex items-center justify-between">
              <span className="flex items-center"><Database size={18} className="mr-2 text-emerald-400" /> Recent Market Prices (YSR Kadapa)</span>
              {!isUsingLiveGovData && (
                <span className="text-xs text-gray-400 bg-gray-800 px-2 py-1 rounded border border-gray-700">Offline DB Mode</span>
              )}
            </h3>
            {isLoading ? (
              <div className="animate-pulse flex space-x-4"><div className="h-4 bg-gray-700 rounded w-3/4"></div></div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm">
                  <thead>
                    <tr className="text-gray-500 border-b border-gray-800">
                      <th className="pb-2 font-medium">Market</th>
                      <th className="pb-2 font-medium">Commodity</th>
                      <th className="pb-2 font-medium text-right">Modal Price (₹/Quintal)</th>
                    </tr>
                  </thead>
                  <tbody>
                    {liveMarketData.map((item, idx) => (
                      <tr key={idx} className="border-b border-gray-800/50 hover:bg-white/5 transition-colors">
                        <td className="py-3 text-gray-300">{item.market}, {item.district}</td>
                        <td className="py-3 font-medium text-white">{item.commodity}</td>
                        <td className="py-3 text-right text-emerald-400 font-bold">₹{item.modal_price}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>

          {/* Smart Alert */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="glass-panel border-l-4 border-l-neon-red p-6 rounded-xl relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-32 h-32 bg-neon-red/10 rounded-full blur-3xl" />
            <div className="flex space-x-4">
              <div className="mt-1">
                <AlertTriangle className="text-neon-red" size={28} />
              </div>
              <div>
                <h3 className="text-xl font-bold text-white mb-2">
                  {isEn ? "Warning: Banana Oversupply Detected" : "హెచ్చరిక: అరటి అధిక సరఫరా కనుగొనబడింది"}
                </h3>
                <p className="text-gray-300 mb-4 text-lg">
                  {isEn 
                    ? "62% farmers in Railway Kodur are planning banana harvest in August. Expected arrivals will exceed mandi capacity by 40%." 
                    : "రైల్వే కోడూరులోని 62% రైతులు ఆగస్టులో అరటి పండించాలని యోచిస్తున్నారు. ఊహించిన రాక మండి సామర్థ్యం కంటే 40% ఎక్కువగా ఉంటుంది."}
                </p>
                <div className="flex items-center space-x-2 text-red-400 bg-red-950/30 px-4 py-2 rounded-lg inline-flex">
                  <TrendingDown size={18} />
                  <span className="font-medium">
                    {isEn ? "Predicted Price Drop: ₹18 → ₹10/kg" : "అంచనా వేయబడిన ధర పతనం: ₹18 → ₹10/kg"}
                  </span>
                </div>
              </div>
            </div>
          </motion.div>

          {/* AI Recommendations */}
          <div className="glass-panel p-6 rounded-xl">
            <h3 className="text-xl font-bold text-white mb-6 flex items-center">
              <ShieldCheck className="text-neon-green mr-2" />
              {isEn ? "AI Diversification Plan" : "AI డైవర్సిఫికేషన్ ప్లాన్"}
            </h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="bg-black/40 border border-gray-800 p-5 rounded-xl hover:border-gray-600 transition-all">
                <div className="flex justify-between items-start mb-4">
                  <h4 className="font-bold text-lg text-gray-200">Current Plan</h4>
                  <span className="bg-red-500/20 text-red-400 text-xs px-2 py-1 rounded">High Risk</span>
                </div>
                <div className="text-3xl font-bold text-white mb-1">5 <span className="text-lg text-gray-500 font-normal">Acres</span></div>
                <p className="text-gray-400 mb-4">Banana Cultivation</p>
                <div className="w-full bg-gray-800 rounded-full h-2">
                  <div className="bg-neon-red h-2 rounded-full" style={{width: '100%'}}></div>
                </div>
              </div>

              <div className="bg-gradient-to-br from-emerald-900/20 to-teal-900/20 border border-emerald-500/30 p-5 rounded-xl hover:border-emerald-500/50 transition-all relative overflow-hidden">
                <div className="absolute top-0 right-0 w-24 h-24 bg-neon-green/10 rounded-full blur-2xl" />
                <div className="flex justify-between items-start mb-4 relative z-10">
                  <h4 className="font-bold text-lg text-neon-green">{isEn ? "Recommended Plan" : "సూచించబడిన ప్లాన్"}</h4>
                  <span className="bg-green-500/20 text-green-400 text-xs px-2 py-1 rounded">Safe Zone</span>
                </div>
                
                <div className="space-y-3 relative z-10">
                  <div>
                    <div className="flex justify-between text-sm mb-1">
                      <span className="text-white">Banana</span>
                      <span className="text-gray-400">2 Acres</span>
                    </div>
                    <div className="w-full bg-gray-800 rounded-full h-1.5">
                      <div className="bg-neon-green h-1.5 rounded-full" style={{width: '40%'}}></div>
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between text-sm mb-1">
                      <span className="text-white">Papaya</span>
                      <span className="text-gray-400">2 Acres</span>
                    </div>
                    <div className="w-full bg-gray-800 rounded-full h-1.5">
                      <div className="bg-emerald-400 h-1.5 rounded-full" style={{width: '40%'}}></div>
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between text-sm mb-1">
                      <span className="text-white">Chilli</span>
                      <span className="text-gray-400">1 Acre</span>
                    </div>
                    <div className="w-full bg-gray-800 rounded-full h-1.5">
                      <div className="bg-teal-400 h-1.5 rounded-full" style={{width: '20%'}}></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column - Status & Tools */}
        <div className="space-y-6">
          <div className="glass-panel p-6 rounded-xl">
            <h3 className="text-lg font-bold text-white mb-4">{isEn ? "Smart Market Routing" : "స్మార్ట్ మార్కెట్ రూటింగ్"}</h3>
            <div className="space-y-4">
              <div className="p-4 bg-black/30 border border-gray-800 rounded-lg opacity-60">
                <div className="flex justify-between items-center mb-2">
                  <div className="flex items-center space-x-2">
                    <MapPin size={16} className="text-red-400" />
                    <span className="font-medium text-gray-300">Kadapa Mandi</span>
                  </div>
                  <span className="text-red-400 text-sm">Overloaded</span>
                </div>
                <p className="text-sm text-gray-500">Wait time: 24+ hrs</p>
              </div>

              <div className="p-4 bg-emerald-900/10 border border-emerald-500/30 rounded-lg">
                <div className="flex justify-between items-center mb-2">
                  <div className="flex items-center space-x-2">
                    <MapPin size={16} className="text-neon-green" />
                    <span className="font-medium text-white">Tirupati Mandi</span>
                  </div>
                  <span className="text-neon-green text-sm">Optimal</span>
                </div>
                <p className="text-sm text-gray-400 mb-2">Wait time: 2 hrs</p>
                <div className="bg-emerald-500/20 text-emerald-400 text-xs px-2 py-1 rounded inline-block">
                  +₹4/kg Gain Expected
                </div>
              </div>
            </div>
          </div>

          <div className="glass-panel p-6 rounded-xl text-center">
            <div className="w-16 h-16 mx-auto bg-gradient-to-br from-indigo-500 to-purple-600 rounded-full flex items-center justify-center mb-4 shadow-[0_0_20px_rgba(99,102,241,0.4)]">
              <Info className="text-white" size={28} />
            </div>
            <h3 className="text-lg font-bold text-white mb-2">What-if Simulator</h3>
            <p className="text-sm text-gray-400 mb-4">Test different crops to see future market scenarios before you plant.</p>
            <button 
              onClick={runSimulation}
              className="w-full py-3 rounded-lg border border-indigo-500 text-indigo-400 hover:bg-indigo-500 hover:text-white transition-all font-bold flex justify-center items-center mb-4"
            >
              Run Simulation <ArrowRight size={18} className="ml-2" />
            </button>
            
            <div className="w-full h-px bg-gray-800 my-4"></div>
            
            <div className="w-16 h-16 mx-auto bg-gradient-to-br from-neon-green to-emerald-600 rounded-full flex items-center justify-center mb-4 shadow-[0_0_20px_rgba(57,255,20,0.4)]">
              <Eye className="text-black" size={28} />
            </div>
            <h3 className="text-lg font-bold text-white mb-2">{isEn ? "AR Crop Preview" : "AR పంట ప్రివ్యూ"}</h3>
            <p className="text-sm text-gray-400 mb-4">{isEn ? "Visualize crop growth and profit potential with AR." : "AR తో పంట పెరుగుదల మరియు లాభాల సామర్థ్యాన్ని దృశ్యమానం చేయండి."}</p>
            <Link 
              to="/ar-crop-preview"
              className="w-full py-3 rounded-lg bg-neon-green text-black hover:bg-emerald-400 transition-all font-bold flex justify-center items-center"
            >
              {isEn ? "Open AR Simulator" : "AR సిమ్యులేటర్‌ని తెరవండి"} <ArrowRight size={18} className="ml-2" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FarmerDashboard;
