import React, { useState } from 'react';
import { Mic, X, Activity } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';

const FloatingMic = ({ language }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const navigate = useNavigate();

  const handleMicClick = () => {
    if (!isOpen) {
      setIsOpen(true);
      return;
    }
    
    setIsListening(!isListening);
    if (!isListening) {
      // Simulate intent detection after 3 seconds
      setTimeout(() => {
        setIsListening(false);
        const randomRoute = ['/farmer', '/officer', '/buyer'][Math.floor(Math.random() * 3)];
        navigate(randomRoute);
        setIsOpen(false);
      }, 3000);
    }
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.9 }}
            className="mb-4 glass-panel w-72 p-4 rounded-2xl relative overflow-hidden"
          >
            {isListening && (
              <div className="absolute inset-0 bg-neon-green/10 animate-pulse pointer-events-none" />
            )}
            
            <button 
              onClick={() => setIsOpen(false)}
              className="absolute top-3 right-3 text-gray-400 hover:text-white"
            >
              <X size={16} />
            </button>
            
            <div className="flex items-center space-x-3 mb-3">
              <div className="w-8 h-8 rounded-full bg-emerald-500/20 flex items-center justify-center text-emerald-400">
                <Activity size={16} />
              </div>
              <h3 className="font-medium text-white">Rythu Mitra AI</h3>
            </div>
            
            <p className="text-sm text-gray-300 mb-4">
              {isListening 
                ? (language === 'en' ? "Listening..." : "వింటున్నాను...") 
                : (language === 'en' ? "Try: 'Show buyer section' or 'Go to my dashboard'" : "ప్రయత్నించండి: 'కొనుగోలుదారుల విభాగం చూపించు'")}
            </p>
            
            {isListening && (
              <div className="flex items-center justify-center space-x-1 h-6">
                {[1, 2, 3, 4, 5].map((i) => (
                  <motion.div
                    key={i}
                    animate={{ height: ['20%', '100%', '20%'] }}
                    transition={{ repeat: Infinity, duration: 1, delay: i * 0.1 }}
                    className="w-1 bg-neon-green rounded-full"
                  />
                ))}
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={handleMicClick}
        className={`w-14 h-14 rounded-full flex items-center justify-center shadow-[0_0_30px_rgba(57,255,20,0.3)] transition-all ${
          isListening 
            ? 'bg-red-500 text-white animate-pulse' 
            : 'bg-gradient-to-r from-neon-green to-emerald-600 text-black'
        }`}
      >
        <Mic size={24} />
      </motion.button>
    </div>
  );
};

export default FloatingMic;
