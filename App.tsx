import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Bus, 
  Volume2, 
  Info, 
  Hand, 
  Map as MapIcon, 
  Settings, 
  ChevronDown,
  Clock,
  AlertCircle
} from 'lucide-react';

interface Arrival {
  id: string;
  route: string;
  minutes: number;
  status: string;
}

export default function App() {
  const [arrivals, setArrivals] = useState<Arrival[]>([]);
  const [loading, setLoading] = useState(true);
  const [requestSent, setRequestSent] = useState(false);

  useEffect(() => {
    const fetchArrivals = async () => {
      try {
        const response = await fetch('/api/arrivals');
        const data = await response.json();
        setArrivals(data);
      } catch (error) {
        console.error('Failed to fetch arrivals:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchArrivals();
    const interval = setInterval(fetchArrivals, 30000);
    return () => clearInterval(interval);
  }, []);

  const handleRequestStop = () => {
    setRequestSent(true);
    setTimeout(() => setRequestSent(false), 5000);
  };

  return (
    <div className="flex justify-center items-center min-h-screen p-4 bg-slate-200">
      {/* Physical Metal Panel Frame */}
      <div className="relative w-full max-w-[400px] h-[800px] bg-slate-400 rounded-[2.5rem] p-4 shadow-2xl border-[12px] border-slate-500 overflow-hidden flex flex-col gap-6">
        
        {/* Industrial Header with Rivets */}
        <div className="flex items-center justify-between px-2 pt-4">
          <div className="size-3 bg-slate-600 rounded-full shadow-inner"></div>
          <div className="flex items-center gap-2">
            <Settings className="size-4 text-slate-700" />
            <span className="text-slate-800 font-bold tracking-widest text-[10px] uppercase">City Transit Authority</span>
          </div>
          <div className="size-3 bg-slate-600 rounded-full shadow-inner"></div>
        </div>

        {/* Flip-Dot Display Screen */}
        <div className="w-full bg-black rounded-xl p-6 border-4 border-slate-800 shadow-[inset_0_4px_10px_rgba(0,0,0,0.8)] flex flex-col items-center justify-center min-h-[220px] relative">
          <div className="absolute inset-0 flip-dot-grid opacity-20 pointer-events-none"></div>
          
          <AnimatePresence mode="wait">
            {loading ? (
              <motion.div 
                key="loading"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="text-flipdot-yellow font-mono text-xl animate-pulse"
              >
                LOADING...
              </motion.div>
            ) : (
              <motion.div 
                key="content"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center"
              >
                <h1 className="text-flipdot-yellow text-4xl font-black tracking-tighter leading-none uppercase drop-shadow-[0_0_8px_rgba(255,215,0,0.6)]">
                  BUS {arrivals[0]?.id || '---'}<br/>
                  <span className="text-6xl">{arrivals[0]?.minutes || '--'} MINS</span>
                </h1>
                <p className="text-flipdot-yellow/60 text-[10px] mt-4 font-mono uppercase tracking-[0.3em]">
                  {arrivals[0]?.route || 'Searching...'}
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Main Panel Section */}
        <div className="flex flex-1 gap-4 overflow-hidden">
          
          {/* Side Distance Meter (LED Segments) */}
          <div className="w-16 bg-slate-800 rounded-2xl p-3 flex flex-col items-center justify-between border-4 border-slate-700 shadow-lg">
            <div className="flex flex-col gap-1 w-full items-center">
              <Bus className="size-4 text-slate-400 mb-2" />
              {[...Array(10)].map((_, i) => (
                <div 
                  key={i}
                  className={`w-full h-4 rounded-sm border transition-all duration-500 ${
                    i >= 5 
                      ? 'bg-primary shadow-[0_0_10px_rgba(19,127,236,0.8)] border-white/20' 
                      : 'bg-slate-900 border-slate-700'
                  }`}
                ></div>
              ))}
            </div>
            <div className="text-[8px] text-slate-400 font-bold uppercase rotate-180 [writing-mode:vertical-lr] tracking-widest">
              Approach distance
            </div>
          </div>

          {/* Interaction Column */}
          <div className="flex-1 flex flex-col gap-4">
            
            {/* Giant Request Button */}
            <motion.button 
              onClick={handleRequestStop}
              whileTap={{ scale: 0.98, translateY: 4 }}
              className={`flex-1 rounded-3xl border-[8px] border-slate-700 shadow-[0_10px_0_#15803d,0_15px_20px_rgba(0,0,0,0.4)] flex flex-col items-center justify-center p-6 transition-colors group relative ${
                requestSent ? 'bg-orange-500 shadow-[0_10px_0_#c2410c]' : 'bg-stop-green'
              }`}
            >
              <div className="size-20 bg-white/20 rounded-full flex items-center justify-center mb-4">
                <Hand className="size-12 text-white font-bold" />
              </div>
              <span className="text-white text-2xl font-black uppercase tracking-widest text-center leading-tight">
                {requestSent ? 'STOP\nREQUESTED' : 'Request\nStop'}
              </span>

              {/* Braille Dots */}
              <div className="mt-6 flex flex-col gap-1 items-center bg-black/10 px-4 py-2 rounded-xl">
                <div className="grid grid-cols-2 gap-1">
                  <div className="size-1.5 bg-white/60 rounded-full"></div>
                  <div className="size-1.5 bg-white/60 rounded-full"></div>
                  <div className="size-1.5 bg-white/10 rounded-full"></div>
                  <div className="size-1.5 bg-white/60 rounded-full"></div>
                  <div className="size-1.5 bg-white/60 rounded-full"></div>
                  <div className="size-1.5 bg-white/10 rounded-full"></div>
                </div>
                <span className="text-[8px] text-white/40 font-bold uppercase tracking-widest">Tactile Braille</span>
              </div>
            </motion.button>

            {/* Information/Help Tray */}
            <div className="h-32 bg-slate-300 rounded-2xl border-4 border-slate-400 shadow-inner p-4 flex gap-3">
              <button className="flex-1 bg-slate-500 rounded-xl flex flex-col items-center justify-center gap-1 shadow-md active:bg-slate-600 transition-colors">
                <Volume2 className="size-6 text-white" />
                <span className="text-[10px] text-white font-bold uppercase">Audio</span>
              </button>
              <button className="flex-1 bg-primary rounded-xl flex flex-col items-center justify-center gap-1 shadow-md active:brightness-90 transition-all">
                <Info className="size-6 text-white" />
                <span className="text-[10px] text-white font-bold uppercase">Help</span>
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Navigation / Status */}
        <div className="mt-auto bg-slate-800 -mx-4 -mb-4 p-4 flex justify-around items-center border-t-4 border-slate-700">
          <div className="flex flex-col items-center gap-1 text-primary">
            <Bus className="size-6" />
            <span className="text-[8px] font-black uppercase">Live</span>
          </div>
          <div className="flex flex-col items-center gap-1 text-slate-400">
            <MapIcon className="size-6" />
            <span className="text-[8px] font-black uppercase">Map</span>
          </div>
          <div className="flex flex-col items-center gap-1 text-slate-400">
            <Clock className="size-6" />
            <span className="text-[8px] font-black uppercase">Schedule</span>
          </div>
        </div>

        {/* Decorative Screw details */}
        <div className="absolute top-8 left-8 size-4 rounded-full bg-slate-600 shadow-inner flex items-center justify-center">
          <div className="w-0.5 h-3 bg-slate-500 rotate-45"></div>
        </div>
        <div className="absolute top-8 right-8 size-4 rounded-full bg-slate-600 shadow-inner flex items-center justify-center">
          <div className="w-0.5 h-3 bg-slate-500 -rotate-45"></div>
        </div>
        <div className="absolute bottom-20 left-8 size-4 rounded-full bg-slate-600 shadow-inner flex items-center justify-center">
          <div className="w-0.5 h-3 bg-slate-500 -rotate-12"></div>
        </div>
        <div className="absolute bottom-20 right-8 size-4 rounded-full bg-slate-600 shadow-inner flex items-center justify-center">
          <div className="w-0.5 h-3 bg-slate-500 rotate-12"></div>
        </div>
      </div>
    </div>
  );
}
