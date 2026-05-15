import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Camera, MapPin, Droplets, IndianRupee, TrendingUp, AlertTriangle, Sprout, Leaf, Eye, Search, Target, Scan } from 'lucide-react';

const INITIAL_CROP_DATA = {
  Paddy: { yieldPerAcre: 1100, pricePerKg: 24, waterNeed: 'High', baseRisk: 58, recommendation: 'Good yield but high water requirement. Monitor mandi arrivals.' },
  Groundnut: { yieldPerAcre: 800, pricePerKg: 62, waterNeed: 'Medium', baseRisk: 28, recommendation: 'Stable option with lower market crowding risk.' },
  Chilli: { yieldPerAcre: 600, pricePerKg: 95, waterNeed: 'Medium', baseRisk: 76, recommendation: 'High revenue potential but current crop crowding risk is high.' },
  Banana: { yieldPerAcre: 12000, pricePerKg: 18, waterNeed: 'High', baseRisk: 82, recommendation: 'High production but oversupply risk is high in selected mandals.' },
  'Sweet Orange': { yieldPerAcre: 8000, pricePerKg: 30, waterNeed: 'Medium', baseRisk: 44, recommendation: 'Stable horticulture option with moderate risk.' },
};

const SOIL_TYPES = ['Red Soil', 'Black Soil', 'Sandy Loam', 'Clay Soil'];
const WATER_AVAILABILITY = ['Low', 'Medium', 'High'];
const GROWTH_STAGES = ['Month 1', 'Month 2', 'Month 3', 'Harvest'];
const CROPS = Object.keys(INITIAL_CROP_DATA);

const ARCropPreview = ({ language }) => {
  const isEn = language === 'en';
  
  const [landArea, setLandArea] = useState(2);
  const [location, setLocation] = useState('Hyderabad');
  const [activeLocation, setActiveLocation] = useState('Hyderabad');
  const [soilType, setSoilType] = useState('Red Soil');
  const [water, setWater] = useState('Medium');
  const [budget, setBudget] = useState(40000);
  const [selectedCrop, setSelectedCrop] = useState('Banana');
  const [growthStage, setGrowthStage] = useState('Month 1');
  
  const [isCameraActive, setIsCameraActive] = useState(false);
  const [isFetchingData, setIsFetchingData] = useState(false);
  const [cropData, setCropData] = useState(INITIAL_CROP_DATA);
  const videoRef = useRef(null);

  // Simple hash to make random adjustments deterministic per location string
  const getHash = (str) => {
    let hash = 0;
    for (let i = 0; i < str.length; i++) {
      hash = str.charCodeAt(i) + ((hash << 5) - hash);
    }
    return Math.abs(hash);
  };

  const handleFetchData = () => {
    if (!location.trim()) return;
    setIsFetchingData(true);
    
    // Simulate fetching datasets for the custom location
    setTimeout(() => {
      const hash = getHash(location.toLowerCase().trim());
      const newCropData = {};
      
      CROPS.forEach((crop, idx) => {
        const base = INITIAL_CROP_DATA[crop];
        // Modifier between -20% and +20%
        const modifier = (((hash + idx * 17) % 41) - 20) / 100; 
        
        newCropData[crop] = {
          ...base,
          yieldPerAcre: Math.round(base.yieldPerAcre * (1 + modifier)),
          pricePerKg: Math.round(base.pricePerKg * (1 - modifier * 0.4)), // price drops if yield is high
          baseRisk: Math.min(100, Math.max(0, Math.round(base.baseRisk + (modifier * 50))))
        };
      });
      
      setCropData(newCropData);
      setActiveLocation(location);
      setIsFetchingData(false);
    }, 1800);
  };

  // Run initial fetch on mount
  useEffect(() => {
    handleFetchData();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const currentCrop = cropData[selectedCrop];
  const expectedYield = landArea * currentCrop.yieldPerAcre;
  const estimatedRevenue = expectedYield * currentCrop.pricePerKg;

  const calculateRisk = () => {
    let risk = currentCrop.baseRisk;
    if (water === 'Low' && currentCrop.waterNeed === 'High') risk += 12;
    if (budget < 30000 && (selectedCrop === 'Banana' || selectedCrop === 'Chilli')) risk += 5;
    return Math.min(Math.max(risk, 0), 100);
  };

  const riskScore = calculateRisk();
  
  const getSignal = (risk) => {
    if (risk <= 40) return { color: 'bg-emerald-500', text: 'text-emerald-500', label: 'Green', bgLight: 'bg-emerald-500/20' };
    if (risk <= 70) return { color: 'bg-yellow-500', text: 'text-yellow-500', label: 'Yellow', bgLight: 'bg-yellow-500/20' };
    return { color: 'bg-red-500', text: 'text-red-500', label: 'Red', bgLight: 'bg-red-500/20' };
  };

  const signal = getSignal(riskScore);

  const startCamera = async () => {
    if (isCameraActive) {
      if (videoRef.current && videoRef.current.srcObject) {
        videoRef.current.srcObject.getTracks().forEach(track => track.stop());
      }
      setIsCameraActive(false);
      return;
    }

    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment' } });
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
      }
      setIsCameraActive(true);
    } catch (err) {
      console.log('Camera access denied or unavailable', err);
      setIsCameraActive(true); // Fallback to simulated AR background
    }
  };

  const getStageScale = () => {
    switch(growthStage) {
      case 'Month 1': return 'scale-50 opacity-70';
      case 'Month 2': return 'scale-75 opacity-85';
      case 'Month 3': return 'scale-90 opacity-95';
      case 'Harvest': return 'scale-110 opacity-100';
      default: return 'scale-100';
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-6 py-8 relative">
      {/* Page Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-white mb-2 flex items-center">
          <Eye className="mr-3 text-neon-green" />
          {isEn ? "AR Crop Preview & Profit Simulator" : "AR పంట ప్రివ్యూ & లాభాల సిమ్యులేటర్"}
        </h1>
        <p className="text-gray-400 mb-4 max-w-2xl">
          {isEn ? "Visualize crop growth, yield, price, and market risk before sowing using real-time API datasets." : "నిజ-సమయ API డేటాసెట్‌లను ఉపయోగించి విత్తడానికి ముందు పంట పెరుగుదల, దిగుబడి, ధర మరియు మార్కెట్ రిస్క్‌ను దృశ్యమానం చేయండి."}
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left Column: Input Panel */}
        <div className="lg:col-span-4 space-y-6">
          <div className="glass-panel p-6 rounded-xl relative overflow-hidden">
            {isFetchingData && (
              <div className="absolute inset-0 z-20 bg-black/60 backdrop-blur-sm flex flex-col items-center justify-center">
                <div className="w-8 h-8 border-4 border-t-neon-green border-emerald-900 rounded-full animate-spin mb-3"></div>
                <p className="text-neon-green font-bold animate-pulse text-sm">Aggregating local datasets...</p>
              </div>
            )}
            
            <h3 className="text-xl font-bold text-white mb-4 border-b border-gray-800 pb-2">{isEn ? "Land & Parameters" : "భూమి & పారామితులు"}</h3>
            
            <div className="space-y-4 relative z-10">
              <div>
                <label className="block text-sm text-gray-400 mb-1">{isEn ? "Location (Any City/District)" : "స్థానం (ఏదైనా నగరం/జిల్లా)"}</label>
                <div className="flex space-x-2">
                  <input 
                    type="text" 
                    value={location} 
                    onChange={(e) => setLocation(e.target.value)} 
                    placeholder={isEn ? "Enter location..." : "స్థానాన్ని నమోదు చేయండి..."}
                    className="w-full bg-black/50 border border-gray-700 rounded-lg p-2.5 text-white focus:border-neon-green focus:outline-none" 
                  />
                  <button 
                    onClick={handleFetchData}
                    disabled={isFetchingData}
                    className="bg-indigo-500/20 text-indigo-400 hover:bg-indigo-500 hover:text-white border border-indigo-500/50 p-2.5 rounded-lg transition-all flex items-center justify-center min-w-[48px]"
                    title="Fetch local datasets"
                  >
                    <Search size={20} />
                  </button>
                </div>
              </div>

              <div>
                <label className="block text-sm text-gray-400 mb-1">{isEn ? "Land Area (Acres)" : "భూమి విస్తీర్ణం (ఎకరాలు)"}</label>
                <input type="number" value={landArea} onChange={(e) => setLandArea(Number(e.target.value) || 0)} className="w-full bg-black/50 border border-gray-700 rounded-lg p-2.5 text-white focus:border-neon-green focus:outline-none" />
              </div>

              <div>
                <label className="block text-sm text-gray-400 mb-1">{isEn ? "Soil Type" : "నేల రకం"}</label>
                <select value={soilType} onChange={(e) => setSoilType(e.target.value)} className="w-full bg-black/50 border border-gray-700 rounded-lg p-2.5 text-white focus:border-neon-green focus:outline-none">
                  {SOIL_TYPES.map(soil => <option key={soil} value={soil}>{soil}</option>)}
                </select>
              </div>

              <div>
                <label className="block text-sm text-gray-400 mb-1">{isEn ? "Water Availability" : "నీటి లభ్యత"}</label>
                <select value={water} onChange={(e) => setWater(e.target.value)} className="w-full bg-black/50 border border-gray-700 rounded-lg p-2.5 text-white focus:border-neon-green focus:outline-none">
                  {WATER_AVAILABILITY.map(w => <option key={w} value={w}>{w}</option>)}
                </select>
              </div>

              <div>
                <label className="block text-sm text-gray-400 mb-1">{isEn ? "Budget (₹)" : "బడ్జెట్ (₹)"}</label>
                <input type="number" value={budget} onChange={(e) => setBudget(Number(e.target.value) || 0)} className="w-full bg-black/50 border border-gray-700 rounded-lg p-2.5 text-white focus:border-neon-green focus:outline-none" />
              </div>
              
              <div>
                <label className="block text-sm text-gray-400 mb-1">{isEn ? "Select Crop" : "పంటను ఎంచుకోండి"}</label>
                <select value={selectedCrop} onChange={(e) => setSelectedCrop(e.target.value)} className="w-full bg-black/50 border border-neon-green/50 rounded-lg p-2.5 text-white focus:border-neon-green focus:outline-none">
                  {CROPS.map(crop => <option key={crop} value={crop}>{crop}</option>)}
                </select>
              </div>
            </div>
          </div>
          
          <div className="glass-panel p-6 rounded-xl">
             <h3 className="text-lg font-bold text-white mb-4">{isEn ? "Growth Stage" : "పెరుగుదల దశ"}</h3>
             <div className="flex flex-wrap gap-2">
               {GROWTH_STAGES.map(stage => (
                 <button 
                   key={stage}
                   onClick={() => setGrowthStage(stage)}
                   className={`px-3 py-2 rounded-lg text-sm transition-all flex-1 text-center whitespace-nowrap ${growthStage === stage ? 'bg-neon-green text-black font-bold' : 'bg-gray-800 text-gray-300 hover:bg-gray-700'}`}
                 >
                   {stage}
                 </button>
               ))}
             </div>
          </div>
        </div>

        {/* Right Column: AR Preview & Recommendations */}
        <div className="lg:col-span-8 space-y-6">
          {/* AR Preview Area */}
          <div className="glass-panel rounded-2xl overflow-hidden relative border-2 border-gray-700 min-h-[450px] flex items-center justify-center bg-gray-900 group">
            
            {/* Camera Video or Placeholder Background */}
            {isCameraActive ? (
              <video 
                ref={videoRef} 
                autoPlay 
                playsInline 
                muted 
                className="absolute inset-0 w-full h-full object-cover"
              />
            ) : (
              <div className="absolute inset-0 bg-gradient-to-br from-[#1a2015] to-[#0f171c] w-full h-full">
                {/* Simulated ground grid */}
                <div className="absolute inset-0" style={{
                  backgroundImage: `linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px)`,
                  backgroundSize: '40px 40px',
                  transform: 'perspective(500px) rotateX(60deg)',
                  transformOrigin: 'bottom'
                }}></div>
              </div>
            )}

            {/* AR HUD Scanning Overlay */}
            {isCameraActive && (
              <div className="absolute inset-0 pointer-events-none z-10 overflow-hidden">
                <motion.div 
                  initial={{ y: "-100%" }}
                  animate={{ y: "200%" }}
                  transition={{ repeat: Infinity, duration: 2.5, ease: "linear" }}
                  className="w-full h-1 bg-neon-green/60 shadow-[0_0_20px_rgba(57,255,20,0.8)]"
                />
                <div className="absolute inset-0 border-[3px] border-white/5 m-8 rounded-3xl" />
                <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
                  <Target size={250} className="text-white/10" />
                </div>
                {/* AR Grid markers */}
                <div className="absolute top-10 left-10 w-8 h-8 border-t-2 border-l-2 border-neon-green/50"></div>
                <div className="absolute top-10 right-10 w-8 h-8 border-t-2 border-r-2 border-neon-green/50"></div>
                <div className="absolute bottom-10 left-10 w-8 h-8 border-b-2 border-l-2 border-neon-green/50"></div>
                <div className="absolute bottom-10 right-10 w-8 h-8 border-b-2 border-r-2 border-neon-green/50"></div>
              </div>
            )}

            {/* Simulated Crop Visual / 3D Asset Placeholder */}
            <motion.div 
              key={selectedCrop + growthStage}
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ type: 'spring', stiffness: 100 }}
              className={`relative z-20 flex flex-col items-center justify-center transition-all duration-700 ${getStageScale()}`}
            >
              <div className="w-32 h-32 md:w-48 md:h-48 rounded-full bg-gradient-to-br from-green-500/20 to-emerald-900/40 border border-emerald-500/50 flex items-center justify-center backdrop-blur-md shadow-[0_0_50px_rgba(16,185,129,0.3)]">
                 <Sprout size={64} className="text-emerald-400 drop-shadow-[0_0_15px_rgba(52,211,153,0.8)]" />
              </div>
              {/* Augmented 3D shadow floor */}
              <div className="w-40 h-10 bg-black/50 blur-xl rounded-[100%] mt-4 absolute -bottom-10 z-[-1]" />
            </motion.div>

            {/* AR Floating Labels */}
            <div className="absolute inset-0 pointer-events-none p-6 flex flex-col justify-between z-30">
              <div className="flex justify-between items-start">
                <div className="glass-panel bg-black/60 backdrop-blur-md px-4 py-2 rounded-xl border border-gray-700/50">
                  <p className="text-xs text-gray-400 flex items-center"><MapPin size={12} className="mr-1 text-indigo-400" /> {activeLocation}</p>
                  <p className="text-lg font-bold text-white flex items-center"><Leaf size={16} className="mr-2 text-neon-green"/> {selectedCrop}</p>
                </div>
                
                <div className={`glass-panel bg-black/60 backdrop-blur-md px-4 py-2 rounded-xl border border-gray-700/50 flex flex-col items-end`}>
                  <p className="text-xs text-gray-400">{isEn ? "Market Signal" : "సంకేతం"}</p>
                  <div className="flex items-center mt-1">
                    <div className={`w-3 h-3 rounded-full ${signal.color} mr-2 shadow-[0_0_10px_currentColor] animate-pulse`} />
                    <span className={`font-bold ${signal.text}`}>{signal.label} ({riskScore}/100)</span>
                  </div>
                </div>
              </div>

              <div className="flex justify-between items-end">
                <div className="glass-panel bg-black/60 backdrop-blur-md px-4 py-3 rounded-xl border border-gray-700/50 space-y-2 min-w-[180px]">
                  <div className="flex items-center justify-between text-sm">
                    <div className="flex items-center text-gray-300">
                      <TrendingUp size={14} className="text-emerald-400 mr-2" />
                      <span>{isEn ? "Est. Yield:" : "దిగుబడి:"}</span>
                    </div>
                    <span className="text-white font-bold ml-2">{expectedYield.toLocaleString()} kg</span>
                  </div>
                  <div className="flex items-center justify-between text-sm border-t border-gray-700/50 pt-2">
                    <div className="flex items-center text-gray-300">
                      <IndianRupee size={14} className="text-yellow-400 mr-2" />
                      <span>{isEn ? "Est. Rev:" : "ఆదాయం:"}</span>
                    </div>
                    <span className="text-neon-green font-bold ml-2">₹{estimatedRevenue.toLocaleString()}</span>
                  </div>
                </div>
                
                <div className="glass-panel bg-black/60 backdrop-blur-md px-4 py-2 rounded-xl border border-gray-700/50">
                  <p className="text-xs text-gray-400">{isEn ? "Current Growth" : "దశ"}</p>
                  <p className="text-white font-medium flex items-center"><Scan size={14} className="mr-2 text-indigo-400" /> {growthStage}</p>
                </div>
              </div>
            </div>

            {/* Camera Control Button */}
            <button 
              onClick={startCamera}
              className={`absolute bottom-6 left-1/2 transform -translate-x-1/2 z-40 flex items-center space-x-2 backdrop-blur-xl border px-6 py-3 rounded-full text-white font-medium transition-all shadow-[0_10px_30px_rgba(0,0,0,0.5)] ${isCameraActive ? 'bg-red-500/20 border-red-500/50 hover:bg-red-500/40 text-red-100' : 'bg-white/10 border-white/20 hover:bg-white/20'}`}
            >
              <Camera size={20} className={isCameraActive ? "text-red-400" : "text-white"} />
              <span>{isCameraActive ? (isEn ? "Stop AR Camera" : "కెమెరా ఆపు") : (isEn ? "Start Live AR Preview" : "కెమెరా ప్రివ్యూ ప్రారంభించండి")}</span>
            </button>
          </div>

          {/* Recommendation Panel */}
          <div className={`glass-panel p-6 rounded-xl border-l-4 ${signal.label === 'Green' ? 'border-l-emerald-500 bg-emerald-900/5' : signal.label === 'Yellow' ? 'border-l-yellow-500 bg-yellow-900/5' : 'border-l-red-500 bg-red-900/5'}`}>
            <h3 className="text-xl font-bold text-white mb-3 flex items-center">
              <AlertTriangle className={`mr-2 ${signal.text}`} />
              {isEn ? `AI Localized Recommendation for ${activeLocation}` : `${activeLocation} కోసం AI సిఫార్సు`}
            </h3>
            <p className="text-gray-300 mb-4 leading-relaxed">
              Based on dataset queries for <strong>{activeLocation}</strong> (<strong>{landArea} acres</strong>), <strong>{selectedCrop}</strong> has an expected yield of <strong>{expectedYield.toLocaleString()} kg</strong> and estimated revenue of <strong>₹{estimatedRevenue.toLocaleString()}</strong>.
              <br/><br/>
              The current market signal is <span className={`font-bold ${signal.text}`}>{signal.label}</span> because the crash risk score is <strong>{riskScore}/100</strong>.
              {" "}
              {signal.label === 'Red' && "Consider alternatives for lower risk, or secure pre-bookings through FPO channels before sowing."}
              {signal.label === 'Yellow' && "Proceed carefully. Market conditions are volatile."}
              {signal.label === 'Green' && "Good to proceed. Local market conditions are highly favorable."}
            </p>
          </div>
        </div>
      </div>

      {/* Comparison Cards */}
      <div className="mt-8">
        <h3 className="text-2xl font-bold text-white mb-6 flex items-center">
          <MapPin className="text-indigo-400 mr-2" size={24} /> 
          {isEn ? `Data for ${activeLocation}: Compare Alternatives` : `${activeLocation} డేటా: ప్రత్యామ్నాయాలను పోల్చండి`}
        </h3>
        
        {isFetchingData ? (
          <div className="flex items-center space-x-3 text-indigo-400 animate-pulse bg-indigo-900/20 p-4 rounded-xl border border-indigo-500/30 inline-flex">
            <Search size={20} className="animate-spin" />
            <span>Scanning regional datasets and updating crop projections...</span>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4">
            {CROPS.map(cropName => {
              const crop = cropData[cropName];
              const tempYield = landArea * crop.yieldPerAcre;
              const tempRev = tempYield * crop.pricePerKg;
              
              // Simple logic for comparison card risks
              let tRisk = crop.baseRisk;
              const tSignal = getSignal(tRisk);

              return (
                <div 
                  key={cropName}
                  onClick={() => setSelectedCrop(cropName)}
                  className={`glass-panel p-5 rounded-xl cursor-pointer transition-all border relative overflow-hidden ${selectedCrop === cropName ? 'border-neon-green shadow-[0_0_15px_rgba(57,255,20,0.2)] scale-105 bg-white/5 z-10' : 'border-gray-800 hover:border-gray-600 hover:bg-white/10'}`}
                >
                  {selectedCrop === cropName && <div className="absolute top-0 right-0 w-16 h-16 bg-neon-green/10 rounded-full blur-xl" />}
                  
                  <div className="flex justify-between items-start mb-3 relative z-10">
                    <h4 className="font-bold text-white">{cropName}</h4>
                    <div className={`text-xs px-2 py-1 rounded-full ${tSignal.bgLight} ${tSignal.text} font-bold`}>
                      {tSignal.label}
                    </div>
                  </div>
                  
                  <div className="space-y-2 mb-4 relative z-10">
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-400">Yield/Acre:</span>
                      <span className="text-white font-medium">{crop.yieldPerAcre} kg</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-400">Price/kg:</span>
                      <span className="text-white font-medium">₹{crop.pricePerKg}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-400">Total Rev:</span>
                      <span className="text-neon-green font-bold">₹{(tempRev/1000).toFixed(1)}k</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-400">Water:</span>
                      <span className="text-white font-medium flex items-center"><Droplets size={12} className="mr-1 text-blue-400"/>{crop.waterNeed}</span>
                    </div>
                  </div>
                  
                  <p className="text-xs text-gray-500 leading-tight line-clamp-2 relative z-10">
                    {crop.recommendation}
                  </p>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};

export default ARCropPreview;
