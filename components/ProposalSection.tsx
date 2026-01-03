
import React, { useState, useRef } from 'react';
import confetti from 'https://cdn.skypack.dev/canvas-confetti';

interface ProposalSectionProps {
  nickname: string;
  fullName: string;
  senderName: string;
}

const ProposalSection: React.FC<ProposalSectionProps> = ({ nickname, fullName, senderName }) => {
  const [isAccepted, setIsAccepted] = useState(false);
  const [noButtonPos, setNoButtonPos] = useState({ x: 0, y: 0 });
  const noButtonRef = useRef<HTMLButtonElement>(null);

  const handleNoHover = () => {
    const newX = (Math.random() - 0.5) * 500;
    const newY = (Math.random() - 0.5) * 300;
    setNoButtonPos({ x: newX, y: newY });
  };

  const handleYes = () => {
    setIsAccepted(true);
    const duration = 5 * 1000;
    const animationEnd = Date.now() + duration;
    const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 0 };

    const randomInRange = (min: number, max: number) => Math.random() * (max - min) + min;

    const interval: any = setInterval(function() {
      const timeLeft = animationEnd - Date.now();
      if (timeLeft <= 0) return clearInterval(interval);
      const particleCount = 50 * (timeLeft / duration);
      confetti({ ...defaults, particleCount, origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 } });
      confetti({ ...defaults, particleCount, origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 } });
    }, 250);
  };

  if (isAccepted) {
    return (
      <div className="text-center py-24 px-4 bg-white/40 backdrop-blur-lg rounded-[4rem] shadow-2xl animate-[fadeIn_1s_ease-in] border-4 border-rose-200">
        <h2 className="text-6xl md:text-9xl font-romantic text-rose-600 mb-8 drop-shadow-xl animate-bounce">SHE SAID YES! 💍</h2>
        <p className="text-2xl md:text-4xl text-rose-500 max-w-3xl mx-auto font-serif-fancy leading-relaxed italic">
          {fullName}, you've made {senderName} the luckiest person in existence. 
          Today is the start of our forever. I love you beyond words.
        </p>
        <div className="mt-16 relative inline-block group">
           <img 
            src="https://images.unsplash.com/photo-1515934751635-c81c6bc9a2d8?auto=format&fit=crop&q=80&w=800" 
            alt="Engagement rings" 
            className="rounded-[3rem] shadow-2xl mx-auto border-8 border-white transform transition-transform duration-700 group-hover:scale-105"
          />
          <div className="absolute -top-10 -left-10 bg-white p-6 rounded-full shadow-2xl text-5xl animate-pulse">🥂</div>
        </div>
      </div>
    );
  }

  return (
    <div className="relative py-28 px-8 text-center bg-white/70 backdrop-blur-2xl rounded-[5rem] shadow-[0_35px_60px_-15px_rgba(244,63,94,0.3)] border border-rose-100 max-w-6xl mx-auto my-24 overflow-hidden group">
      <div className="absolute -top-24 -left-24 w-64 h-64 bg-rose-100/50 rounded-full blur-3xl group-hover:bg-rose-200/50 transition-colors"></div>
      <div className="absolute -bottom-24 -right-24 w-64 h-64 bg-rose-100/50 rounded-full blur-3xl group-hover:bg-rose-200/50 transition-colors"></div>
      
      <h2 className="text-5xl md:text-7xl font-serif-fancy mb-10 text-rose-900 tracking-tight">To my beloved {nickname}...</h2>
      <p className="text-xl md:text-3xl text-rose-800 mb-16 leading-relaxed max-w-4xl mx-auto font-light">
        I know I've been a handful sometimes, and I've made my fair share of mistakes. 
        But through it all, you've been my anchor. I can't imagine a single second of my life without you by my side.
      </p>
      
      <div className="text-5xl md:text-8xl font-romantic text-rose-600 mb-24 animate-pulse drop-shadow-md">
        Will you marry me, {fullName}?
      </div>

      <div className="flex flex-col md:flex-row items-center justify-center gap-12 relative h-56">
        <button
          onClick={handleYes}
          className="px-20 py-8 bg-gradient-to-r from-rose-500 to-pink-600 hover:from-rose-600 hover:to-pink-700 text-white text-4xl font-bold rounded-full shadow-[0_20px_50px_rgba(244,63,94,0.4)] transition-all transform hover:scale-110 active:scale-95 z-10 border-b-8 border-rose-800"
        >
          YES! ❤️
        </button>

        <button
          ref={noButtonRef}
          onMouseEnter={handleNoHover}
          style={{
            transform: `translate(${noButtonPos.x}px, ${noButtonPos.y}px)`,
            transition: 'transform 0.25s cubic-bezier(0.34, 1.56, 0.64, 1)'
          }}
          className="px-10 py-4 bg-gray-50 text-gray-300 text-xl font-medium rounded-full shadow-inner cursor-not-allowed border border-gray-100"
        >
          No (Wait, catch me!)
        </button>
      </div>
      
      <p className="mt-12 text-rose-300 italic text-lg tracking-widest font-serif">- YOURS FOREVER, {senderName.toUpperCase()} -</p>
    </div>
  );
};

export default ProposalSection;
