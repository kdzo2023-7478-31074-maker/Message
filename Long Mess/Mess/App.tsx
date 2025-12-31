
import React, { useState, useEffect } from 'react';
import Canvas from './components/Canvas';
import LetterPage from './components/LetterPage';
import LongMessagePage from './components/LongMessagePage';
import { FlowerStyle, AnimationParams, AppView, ExclusionZone } from './types';

const FIXED_STYLE: FlowerStyle = {
  name: "Celestial Bloom",
  colors: ["#1d4ed8", "#2563eb", "#3b82f6", "#60a5fa", "#93c5fd"],
  petalCount: 6,
  petalRoundness: 0.45,
  bloomDensity: 28
};

const FIXED_PARAMS: AnimationParams = {
  speed: 0.15,
  wind: 1.1,
  scale: 1.0
};

const App: React.FC = () => {
  const [view, setView] = useState<AppView>('art');
  const [exclusion, setExclusion] = useState<ExclusionZone | undefined>();
  const [scrollOffset, setScrollOffset] = useState(0);

  useEffect(() => {
    const updateExclusion = () => {
      const isMobile = window.innerWidth < 768;
      setExclusion({
        x: window.innerWidth / 2,
        y: window.innerHeight / 2,
        radius: isMobile ? 100 : 180
      });
    };

    window.addEventListener('resize', updateExclusion);
    updateExclusion();
    return () => window.removeEventListener('resize', updateExclusion);
  }, [view]);

  const toggleView = (newView: AppView) => {
    setView(prev => {
      if (prev !== newView) {
        setScrollOffset(0); // Reset scroll when switching views
      }
      return prev === newView ? 'art' : newView;
    });
  };

  return (
    <div className="relative w-full h-screen overflow-hidden bg-[#050a14] flex items-center justify-center">
      {/* Background Art with Parallax Support */}
      <Canvas 
        style={FIXED_STYLE} 
        params={FIXED_PARAMS} 
        exclusionZone={view === 'art' ? exclusion : undefined} 
        scrollOffset={scrollOffset}
      />

      {/* Main Navigation UI */}
      {view === 'art' ? (
        <div className="relative flex flex-col md:flex-row gap-10 md:gap-16 items-center justify-center animate-in fade-in zoom-in duration-1000 p-6">
          
          {/* Button 1: Short Message */}
          <div className="relative flex flex-col items-center group">
            <button
              onClick={() => toggleView('letter')}
              aria-label="Open message for Bubs"
              className="relative w-28 h-28 md:w-40 md:h-40 transition-all duration-700 ease-out hover:scale-105 active:scale-90 flex items-center justify-center rounded-full focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-blue-400/50 shadow-[0_0_50px_rgba(59,130,246,0.1)]"
            >
              <div className="absolute inset-0 bg-blue-500/20 blur-3xl rounded-full scale-125 transition-all duration-700 opacity-40 group-hover:opacity-80 animate-pulse"></div>
              <div className="w-full h-full flex items-center justify-center rounded-full border border-blue-400/30 bg-blue-900/10 backdrop-blur-md p-6 md:p-8">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="w-full h-full text-blue-200">
                  <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" /><polyline points="22,6 12,13 2,6" />
                </svg>
              </div>
            </button>
            <span className="mt-3 md:mt-4 text-[9px] md:text-[10px] uppercase tracking-[0.4em] text-blue-200/60 font-medium whitespace-nowrap">Message for Bubs</span>
          </div>

          {/* Button 2: Long Message */}
          <div className="relative flex flex-col items-center group">
            <button
              onClick={() => toggleView('long-message')}
              aria-label="Read A Bubble of Hope: An Essay on Love"
              className="relative w-28 h-28 md:w-40 md:h-40 transition-all duration-700 ease-out hover:scale-105 active:scale-90 flex items-center justify-center rounded-full focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-blue-400/50 shadow-[0_0_50px_rgba(59,130,246,0.1)]"
            >
              <div className="absolute inset-0 bg-blue-400/20 blur-3xl rounded-full scale-125 transition-all duration-700 opacity-40 group-hover:opacity-80 animate-pulse delay-300"></div>
              <div className="w-full h-full flex items-center justify-center rounded-full border border-blue-400/30 bg-blue-900/10 backdrop-blur-md p-6 md:p-8">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="w-full h-full text-blue-200">
                  <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"></path><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"></path>
                </svg>
              </div>
            </button>
            <span className="mt-3 md:mt-4 text-[9px] md:text-[10px] uppercase tracking-[0.2em] md:tracking-[0.3em] text-blue-200/60 font-medium text-center px-2 max-w-[160px] md:max-w-[200px]">A Bubble of Hope An Essay on Love</span>
          </div>

        </div>
      ) : (
        /* Back Button - Positioned consistently */
        <button
          onClick={() => toggleView('art')}
          aria-label="Back to garden view"
          className="fixed z-[100] top-4 right-4 md:top-12 md:right-12 w-12 h-12 md:w-16 md:h-16 group transition-all duration-700 ease-in-out hover:scale-110 active:scale-90 flex items-center justify-center rounded-full focus-visible:outline-none"
        >
          <div className="absolute inset-0 bg-blue-500/20 blur-2xl rounded-full animate-pulse"></div>
          <div className="w-full h-full flex items-center justify-center rounded-full border border-blue-400/20 bg-blue-900/40 backdrop-blur-xl p-3 md:p-4 shadow-lg">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-full h-full text-blue-200">
              <line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line>
            </svg>
          </div>
        </button>
      )}

      {/* Pages */}
      {view === 'letter' && <LetterPage onBack={() => toggleView('art')} />}
      {view === 'long-message' && (
        <LongMessagePage 
          onBack={() => toggleView('art')} 
          onScroll={setScrollOffset} 
        />
      )}
    </div>
  );
};

export default App;
