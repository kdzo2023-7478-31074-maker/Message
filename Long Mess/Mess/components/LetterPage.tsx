
import React from 'react';

interface LetterPageProps {
  onBack: () => void;
}

const LetterPage: React.FC<LetterPageProps> = ({ onBack }) => {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#050a14]/90 backdrop-blur-xl p-4 md:p-6 animate-in fade-in zoom-in duration-1000">
      {/* Animated Shading Background */}
      <div className="absolute inset-0 opacity-20 pointer-events-none overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-[50%] h-[50%] bg-blue-600/30 blur-[120px] animate-pulse"></div>
        <div className="absolute bottom-1/4 right-1/4 w-[50%] h-[50%] bg-blue-400/20 blur-[100px] animate-pulse delay-700"></div>
      </div>

      <div className="relative w-full max-w-2xl min-h-[400px] md:aspect-[1.6/1] bg-[#d6ccbc] border-[8px] md:border-[12px] border-[#1e3a8a] shadow-[0_0_100px_rgba(30,58,138,0.5)] rounded-sm overflow-hidden flex items-center justify-center">
        
        {/* Corner Flourishes */}
        <div className="absolute top-0 left-0 w-16 h-16 md:w-32 md:h-32 border-t-[3px] md:border-t-[4px] border-l-[3px] md:border-l-[4px] border-[#1e3a8a] m-2 md:m-3 opacity-30"></div>
        <div className="absolute top-0 right-0 w-16 h-16 md:w-32 md:h-32 border-t-[3px] md:border-t-[4px] border-r-[3px] md:border-r-[4px] border-[#1e3a8a] m-2 md:m-3 opacity-30"></div>
        <div className="absolute bottom-0 left-0 w-16 h-16 md:w-32 md:h-32 border-b-[3px] md:border-b-[4px] border-l-[3px] md:border-l-[4px] border-[#1e3a8a] m-2 md:m-3 opacity-30"></div>
        <div className="absolute bottom-0 right-0 w-16 h-16 md:w-32 md:h-32 border-b-[3px] md:border-b-[4px] border-r-[3px] md:border-r-[4px] border-[#1e3a8a] m-2 md:m-3 opacity-30"></div>
        
        {/* Inner Panel */}
        <div className="relative w-[94%] h-[90%] md:w-[92%] md:h-[84%] bg-gradient-to-br from-[#1e3a8a] via-[#1d4ed8] to-[#1e3a8a] border-2 border-[#d6ccbc]/40 rounded-sm shadow-[inset_0_0_50px_rgba(0,0,0,0.5)] flex flex-col p-6 md:p-8 items-center justify-between text-[#d6ccbc]">
          
          {/* Header */}
          <div className="flex items-center gap-4 md:gap-6 w-full opacity-60">
            <div className="flex-1 h-[0.5px] bg-[#d6ccbc]"></div>
            <div className="text-lg md:text-xl transform rotate-45">✦</div>
            <div className="flex-1 h-[0.5px] bg-[#d6ccbc]"></div>
          </div>

          {/* Letter Body */}
          <div className="flex flex-col items-center w-full space-y-4 md:space-y-6 text-center">
            <h1 className="text-4xl md:text-6xl font-serif italic tracking-tighter opacity-95 drop-shadow-[0_4px_8px_rgba(0,0,0,0.3)] select-none">
              Thank You
            </h1>
            
            <div className="w-12 md:w-16 h-[1px] bg-[#d6ccbc] opacity-40"></div>
            
            <div className="space-y-3 md:space-y-4 w-full max-w-sm">
              <p className="text-[10px] md:text-xs uppercase tracking-[0.3em] md:tracking-[0.4em] font-medium opacity-80">
                A Message of Gratitude
              </p>
              <div className="relative py-3 md:py-4 px-4 md:px-6 border-y border-[#d6ccbc]/10">
                <p className="text-xs md:text-sm italic tracking-[0.1em] md:tracking-widest leading-relaxed opacity-90">
                  "Like flowers drifting in a celestial sea, your kindness illuminates the darkest night."
                </p>
              </div>
              <p className="text-[9px] md:text-[10px] uppercase tracking-[0.2em] font-light italic mt-4 md:mt-6 opacity-60">
                Forever Your Companion
              </p>
            </div>
          </div>

          {/* Footer */}
          <div className="flex items-center gap-4 md:gap-6 w-full opacity-60">
            <div className="flex-1 h-[0.5px] bg-[#d6ccbc]"></div>
            <div className="text-lg md:text-xl transform rotate-45">✦</div>
            <div className="flex-1 h-[0.5px] bg-[#d6ccbc]"></div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LetterPage;
