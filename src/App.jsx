import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import FloatingMic from './components/FloatingMic';
import LandingPage from './pages/LandingPage';
import FarmerDashboard from './pages/FarmerDashboard';
import OfficerDashboard from './pages/OfficerDashboard';
import BuyerPortal from './pages/BuyerPortal';
import VoiceAssistant from './pages/VoiceAssistant';
import FarmLeasing from './pages/FarmLeasing';
import ARCropPreview from './pages/ARCropPreview';

function App() {
  const [language, setLanguage] = useState('en'); // en or te

  const toggleLanguage = () => {
    setLanguage(prev => prev === 'en' ? 'te' : 'en');
  };

  return (
    <Router>
      <div className="min-h-screen flex flex-col bg-[#0B0D17] text-white overflow-x-hidden relative">
        <div className="absolute top-0 left-0 w-full h-full overflow-hidden -z-10 pointer-events-none">
          <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] rounded-full bg-neon-green/5 blur-[120px]" />
          <div className="absolute bottom-[-20%] right-[-10%] w-[50%] h-[50%] rounded-full bg-blue-500/10 blur-[150px]" />
        </div>
        
        <Navbar language={language} toggleLanguage={toggleLanguage} />
        
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<LandingPage language={language} />} />
            <Route path="/farmer" element={<FarmerDashboard language={language} />} />
            <Route path="/officer" element={<OfficerDashboard language={language} />} />
            <Route path="/buyer" element={<BuyerPortal language={language} />} />
            <Route path="/ai-assistant" element={<VoiceAssistant language={language} />} />
            <Route path="/leasing" element={<FarmLeasing language={language} />} />
            <Route path="/ar-crop-preview" element={<ARCropPreview language={language} />} />
          </Routes>
        </main>

        <FloatingMic language={language} />
      </div>
    </Router>
  );
}

export default App;
