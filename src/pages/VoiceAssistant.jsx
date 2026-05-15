import React, { useState, useRef, useEffect } from 'react';
import { Mic, Send, Volume2, User, Activity } from 'lucide-react';
import { motion } from 'framer-motion';

const VoiceAssistant = ({ language }) => {
  const isEn = language === 'en';
  const [isListening, setIsListening] = useState(false);
  const [inputText, setInputText] = useState('');
  
  const [messages, setMessages] = useState([
    {
      id: 1,
      sender: 'user',
      text: 'What is my crop risk score?',
      textTe: 'నా పంట రిస్క్ స్కోర్ ఎంత?',
    },
    {
      id: 2,
      sender: 'ai',
      text: 'Based on your farm profile in Railway Kodur, your Banana cultivation plan has a High Risk (Score: 82) of oversupply. Would you like me to suggest a safer crop combination?',
      textTe: 'రైల్వే కోడూరులో మీ ప్రొఫైల్ ఆధారంగా, మీ అరటి సాగు ప్లాన్‌కు అధిక ప్రమాదం (స్కోరు: 82) ఉంది. నేను మీకు సురక్షితమైన పంటల కలయికను సూచించమంటారా?',
    }
  ]);
  
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = (e) => {
    e?.preventDefault();
    if (!inputText.trim()) return;

    const query = inputText.toLowerCase();
    const newUserMsg = {
      id: Date.now(),
      sender: 'user',
      text: inputText,
      textTe: inputText,
    };

    setMessages(prev => [...prev, newUserMsg]);
    setInputText('');
    setIsListening(false);

    // Simulate AI thinking and replying
    setTimeout(() => {
      let aiResponseEn = 'I am analyzing the latest data from the Agmarknet database...';
      let aiResponseTe = 'నేను తాజా డేటాను విశ్లేషిస్తున్నాను...';

      if (query.includes('tomato')) {
        aiResponseEn = 'Tomatoes currently have a Low Risk profile in Kadapa. Sowing now is optimal. Step 1: Use mulching to prevent moisture loss. Step 2: Ensure proper staking as early summer winds might affect yield. Predicted price at harvest: ₹1,200/Quintal.';
        aiResponseTe = 'టొమాటోలకు కడపలో ప్రస్తుతం తక్కువ రిస్క్ ఉంది. స్టెప్ 1: తేమ కోల్పోకుండా మల్చింగ్ వాడండి. స్టెప్ 2: సరైన స్టాకింగ్ ఉండేలా చూసుకోండి. అంచనా ధర: క్వింటాల్‌కు ₹1,200.';
      } else if (query.includes('banana')) {
        aiResponseEn = 'Banana (Grand Naine) has a High Risk (82) of oversupply in 8 months. Step 1: Delay your harvest by 3 weeks if possible. Step 2: Book cold storage slots now. Consider diversifying 50% of your land with Papaya.';
        aiResponseTe = 'అరటి సాగులో అధిక ప్రమాదం (82) ఉంది. స్టెప్ 1: సాధ్యమైతే మీ పంటకోతను 3 వారాలు వాయిదా వేయండి. స్టెప్ 2: ఇప్పుడే కోల్డ్ స్టోరేజ్ స్లాట్‌లను బుక్ చేయండి.';
      } else if (query.includes('suggest') || query.includes('alternative') || query.includes('low risk')) {
        aiResponseEn = 'Based on Kadapa soil and current market trends, I suggest Papaya (Taiwan 786) or Sweet Orange (Mosambi). Both show a stable demand curve with minimal local sowing intent right now.';
        aiResponseTe = 'కడప నేల మరియు మార్కెట్ ట్రెండ్స్ ఆధారంగా, నేను బొప్పాయి లేదా బత్తాయిని సూచిస్తున్నాను. వీటికి స్థిరమైన డిమాండ్ ఉంది.';
      } else if (query.includes('price')) {
        aiResponseEn = 'Today in Kadapa Mandi: Banana is at ₹1,800/Quintal and Tomato is at ₹1,100/Quintal. Prices are relatively stable compared to last week.';
        aiResponseTe = 'ఈ రోజు కడప మండిలో: అరటి క్వింటాల్‌కు ₹1,800 మరియు టొమాటో ₹1,100. గత వారంతో పోలిస్తే ధరలు స్థిరంగా ఉన్నాయి.';
      } else {
        aiResponseEn = 'Based on current AGMARKNET data, your region is showing moderate overall volatility. Could you specify which crop you are planning to sow?';
        aiResponseTe = 'ప్రస్తుత AGMARKNET డేటా ఆధారంగా, మీ ప్రాంతంలో మోడరేట్ అస్థిరత ఉంది. మీరు ఏ పంటను విత్తుతున్నారో తెలుపగలరా?';
      }

      const newAiMsg = {
        id: Date.now() + 1,
        sender: 'ai',
        text: aiResponseEn,
        textTe: aiResponseTe,
      };
      setMessages(prev => [...prev, newAiMsg]);
    }, 1000);
  };

  const toggleListen = () => {
    setIsListening(!isListening);
    if (!isListening) {
      // simulate speech recognition
      setTimeout(() => {
        setInputText(isEn ? 'Show me alternative crops.' : 'నాకు ప్రత్యామ్నాయ పంటలను చూపించు.');
        setIsListening(false);
      }, 2000);
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-6 py-12">
      <div className="text-center mb-10">
        <div className="w-20 h-20 mx-auto rounded-full bg-gradient-to-br from-emerald-500/20 to-teal-500/20 flex items-center justify-center mb-6 border border-emerald-500/30">
          <Activity size={40} className="text-emerald-400" />
        </div>
        <h1 className="text-4xl font-bold text-white mb-4">
          Rythu Mitra AI
        </h1>
        <p className="text-gray-400 text-lg">
          {isEn ? "Multilingual Conversational AI for Farmers" : "రైతుల కోసం బహుభాషా సంభాషణ AI"}
        </p>
      </div>

      <div className="glass-panel rounded-3xl relative overflow-hidden flex flex-col h-[500px]">
        {/* Messages Area */}
        <div className="flex-1 overflow-y-auto p-8 space-y-6">
          {messages.map((msg) => (
            <div key={msg.id} className={`flex items-start space-x-4 ${msg.sender === 'ai' ? 'flex-row-reverse space-x-reverse' : ''}`}>
              <div className={`w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 ${
                msg.sender === 'ai' ? 'bg-emerald-500/20 border border-emerald-500/50 text-emerald-400' : 'bg-gray-800 text-gray-400'
              }`}>
                {msg.sender === 'ai' ? <Activity size={20} /> : <User size={20} />}
              </div>
              <div className={`px-5 py-3 rounded-2xl max-w-[80%] ${
                msg.sender === 'ai' 
                  ? 'bg-emerald-900/20 border border-emerald-500/20 rounded-tr-none' 
                  : 'bg-gray-800/80 rounded-tl-none'
              }`}>
                <p className="text-white">{isEn ? msg.text : msg.textTe}</p>
                {msg.sender === 'ai' && (
                  <button className="mt-3 flex items-center space-x-1 text-xs text-emerald-400 bg-emerald-500/10 px-2 py-1 rounded">
                    <Volume2 size={14} /> <span>{isEn ? 'Play Audio' : 'ఆడియో ప్లే చేయండి'}</span>
                  </button>
                )}
              </div>
            </div>
          ))}
          {isListening && (
            <div className="flex items-center space-x-2 text-emerald-400 justify-center py-4">
              <span className="animate-pulse">Listening...</span>
              <div className="flex space-x-1">
                {[1, 2, 3].map(i => (
                  <motion.div key={i} animate={{ height: ['8px', '24px', '8px'] }} transition={{ repeat: Infinity, duration: 1, delay: i * 0.1 }} className="w-1 bg-emerald-400 rounded-full" />
                ))}
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Input Area */}
        <div className="p-4 border-t border-gray-800 bg-black/40">
          <form onSubmit={handleSend} className="flex items-center space-x-3">
            <button 
              type="button"
              onClick={toggleListen}
              className={`p-4 rounded-full flex-shrink-0 transition-all ${
                isListening 
                  ? 'bg-red-500 text-white shadow-[0_0_20px_rgba(239,68,68,0.5)] animate-pulse' 
                  : 'glass-panel text-gray-400 hover:text-emerald-400 hover:border-emerald-500/50'
              }`}
            >
              <Mic size={24} />
            </button>
            <input 
              type="text" 
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              placeholder={isEn ? "Ask Rythu Mitra about market prices, weather, or crop risks..." : "మార్కెట్ ధరలు, వాతావరణం గురించి అడగండి..."}
              className="flex-1 bg-transparent border border-gray-700 rounded-xl px-5 py-4 text-white focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 transition-all"
            />
            <button 
              type="submit"
              disabled={!inputText.trim()}
              className="p-4 rounded-xl bg-gradient-to-r from-neon-green to-emerald-600 text-black disabled:opacity-50 disabled:cursor-not-allowed hover:shadow-[0_0_20px_rgba(57,255,20,0.3)] transition-all flex-shrink-0"
            >
              <Send size={24} />
            </button>
          </form>
          <div className="mt-4 flex gap-3 justify-center text-xs overflow-x-auto pb-2">
            <button onClick={() => setInputText("What are today's tomato prices?")} className="px-3 py-1.5 bg-white/5 rounded-full text-gray-400 border border-white/10 whitespace-nowrap hover:bg-white/10 hover:text-white transition-all">"What are today's tomato prices?"</button>
            <button onClick={() => setInputText("Suggest a low-risk crop for Anantapur")} className="px-3 py-1.5 bg-white/5 rounded-full text-gray-400 border border-white/10 whitespace-nowrap hover:bg-white/10 hover:text-white transition-all">"Suggest a low-risk crop for Anantapur"</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default VoiceAssistant;
