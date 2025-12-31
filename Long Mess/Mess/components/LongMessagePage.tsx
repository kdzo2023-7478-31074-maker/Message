
import React, { useRef, useEffect } from 'react';

interface LongMessagePageProps {
  onBack: () => void;
  onScroll?: (y: number) => void;
}

const LongMessagePage: React.FC<LongMessagePageProps> = ({ onBack, onScroll }) => {
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = scrollContainerRef.current;
    if (!container || !onScroll) return;

    const handleScroll = () => {
      onScroll(container.scrollTop);
    };

    container.addEventListener('scroll', handleScroll, { passive: true });
    return () => container.removeEventListener('scroll', handleScroll);
  }, [onScroll]);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#050a14]/95 backdrop-blur-2xl p-2 md:p-8 animate-in fade-in zoom-in duration-1000">
      {/* Animated Shading Background */}
      <div className="absolute inset-0 opacity-20 pointer-events-none overflow-hidden">
        <div className="absolute top-1/4 right-1/4 w-[60%] h-[60%] bg-blue-500/20 blur-[150px] animate-pulse"></div>
        <div className="absolute bottom-1/4 left-1/4 w-[60%] h-[60%] bg-blue-700/20 blur-[150px] animate-pulse delay-1000"></div>
      </div>

      <div className="relative w-full max-w-3xl h-[92vh] md:h-[85vh] bg-[#d6ccbc] border-[6px] md:border-[8px] border-[#1e3a8a] shadow-[0_0_80px_rgba(30,58,138,0.4)] rounded-sm overflow-hidden flex flex-col">
        
        {/* Subtle Decorative Top Bar (Empty for cleaner look) */}
        <div className="w-full h-2 md:h-3 bg-[#1e3a8a] shrink-0"></div>

        {/* Scrollable Content Area */}
        <div 
          ref={scrollContainerRef}
          className="flex-1 overflow-y-auto custom-scrollbar p-6 md:p-12 space-y-8"
        >
          <div className="max-w-xl mx-auto space-y-10 md:space-y-12">
            
            {/* Title Section */}
            <div className="text-center space-y-3 md:space-y-4">
              <h2 className="text-3xl md:text-5xl font-serif italic text-[#1e3a8a] tracking-tight leading-tight">A Bubble of Hope:<br/>An Essay on Love</h2>
              <div className="w-16 md:w-24 h-[1px] bg-[#1e3a8a]/30 mx-auto"></div>
            </div>

            {/* Long Message Content */}
            <div className="space-y-6 text-[#1e3a8a]/90 font-serif text-base md:text-xl leading-relaxed italic">
              <p>
                I have written so many proses, poems, and more—attempting to kill the longing I felt for people, to live and be understood, to finally stop the bleeding through my pen and loosen pain's hold on my soul. And for once in my life, it actually did.
              </p>
              
              <p>
                The flower called you blossomed on the hollow sidewalk I had set upon, the path I called "what I deserved." I kept walking that same path, dreary and exhausting—but the flower was there, inconspicuously garnering my attention like a bubble of hope forming in my head. One day, two days, then it went on and on, seeing it daily—seeing you daily. That was when I knew I would finally walk a different path.
              </p>

              <p>
                I truly did see you as a friend at first, nothing more, nothing less—someone pleasant to be around, whose presence was a breath of fresh air. Only to realize this is exactly what I wanted, what I needed. When all the smoke from burning myself alive smothered me, I forgot there was no air in smoke, only the dread it brought. That's when I knew I had started seeing you differently—not in the soft light of my idealization, but in the reality of my thoughts.
              </p>

              <p>
                This past year I saw all the flowers you had, beautiful as they are. But I am not. That's what popped my bubble.
              </p>

              <div className="py-4 md:py-8 flex justify-center">
                <span className="text-2xl opacity-40">❦</span>
              </div>

              <p>
                I know I'm not clean. I breathe like a broken thing, too loud and corroded. I talk with my hands like I'm trying to rip out a part of my chest. I'm always a mess. I want things too hard and I end up spilling into everything I do and love. And I think you already see that.
              </p>

              <p>
                I don't love in ripples—I do it in waves, and I'm afraid I'll wash you away. I do not know if I can love you the way you want and need, in the way you deserve. But that is exactly why I will try. I may not be everything you want, but I will try to be everything you need. For that, forgive me.
              </p>
              
              <p>
                You don't need to want me in your life, but I hope I become the first thought you have when you're in pain, when you feel sad, when you need someone to lean on. You can walk away and I'll accept it, for I will still walk towards you, even when your back threatens to leave my sight.
              </p>

              <div className="pt-8 md:pt-12 text-right">
                <p className="text-base md:text-xl leading-relaxed">
                  Right now I cannot give you the world, nor the stability you desire, but I can give your heart safety and care. I wish I could give you more.
                </p>
                <span className="font-bold not-italic text-xl md:text-2xl uppercase tracking-wider block mt-4 md:mt-6 opacity-80">Forgive me. I love you.</span>
              </div>
            </div>
          </div>
        </div>
        
        {/* Subtle Footer */}
        <div className="w-full h-4 bg-gradient-to-t from-[#1e3a8a]/10 to-transparent shrink-0"></div>
      </div>

      <style>{`
        .custom-scrollbar::-webkit-scrollbar {
          width: 4px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: rgba(30, 58, 138, 0.05);
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: rgba(30, 58, 138, 0.3);
          border-radius: 10px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: rgba(30, 58, 138, 0.5);
        }
      `}</style>
    </div>
  );
};

export default LongMessagePage;
