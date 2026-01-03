
import React, { useState, useEffect } from 'react';
import FloatingHearts from './components/FloatingHearts';
import ProposalSection from './components/ProposalSection';
import { generateLoveMessage } from './services/geminiService';
import { Memory } from './types';

const App: React.FC = () => {
  const nickname = "Ashu";
  const fullName = "Ashwini";
  const senderName = "Mudit";
  const anniversaryDate = "March 23, 2024";
  
  const [apologyMsg, setApologyMsg] = useState<string>("Writing a letter from my heart...");
  const [reasons, setReasons] = useState<string>("Thinking of all the reasons I love you...");
  const [isLoading, setIsLoading] = useState(true);

  const memories: Memory[] = [
    { id: 1, title: "March 23, 2024", description: `The magical day our souls connected. The moment everything changed for ${senderName}.`, emoji: "📅" },
    { id: 2, title: "Your Words", description: `We haven't met, yet every word you type and speak meets my heart exactly where it needs to be.`, emoji: "⌨️" },
    { id: 3, title: "The Soul Connection", description: `Distance means nothing when someone means everything. You are my home across the miles.`, emoji: "✈️" },
  ];

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [apology, praise] = await Promise.all([
          generateLoveMessage('apology', nickname, senderName),
          generateLoveMessage('praise', nickname, senderName)
        ]);
        setApologyMsg(apology);
        setReasons(praise);
      } catch (err) {
        console.error("Failed to load romantic messages", err);
      } finally {
        setIsLoading(false);
      }
    };
    fetchData();
  }, []);

  return (
    <div className="min-h-screen relative pb-24 overflow-x-hidden selection:bg-rose-200 bg-[#fff5f6]">
      <FloatingHearts />
      
      {/* Hero Section */}
      <section className="relative h-screen flex flex-col items-center justify-center text-center px-6">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2?auto=format&fit=crop&q=80&w=1920" 
            alt="Romantic Sunset" 
            className="w-full h-full object-cover opacity-15 grayscale-[20%]"
          />
        </div>
        <div className="z-10 space-y-8 animate-[fadeIn_2s_ease-out]">
          <div className="inline-block px-6 py-2 bg-rose-500/10 backdrop-blur-md text-rose-600 rounded-full text-xs font-black tracking-[0.3em] uppercase mb-4 border border-rose-200">
            A Message From Mudit to his Ashu
          </div>
          <h1 className="text-8xl md:text-[12rem] font-romantic text-rose-600 mb-4 drop-shadow-2xl hover:scale-105 transition-transform duration-500 cursor-default">
            {nickname}
          </h1>
          <p className="text-2xl md:text-4xl text-rose-800 max-w-4xl mx-auto font-serif-fancy italic leading-relaxed px-4 drop-shadow-sm">
            "Since {anniversaryDate}, your words have been the heartbeat of my soul."
          </p>
          <div className="pt-20 flex flex-col items-center gap-4">
            <span className="text-rose-400 font-bold tracking-[0.4em] text-xs animate-pulse">SCROLL TO SEE OUR JOURNEY</span>
            <div className="animate-bounce">
              <svg className="w-10 h-10 text-rose-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 14l-7 7m0 0l-7-7m7 7V3" />
              </svg>
            </div>
          </div>
        </div>
      </section>

      {/* The Apology Section */}
      <section className="container mx-auto px-6 py-32 relative z-10">
        <div className="bg-white/80 backdrop-blur-xl p-16 rounded-[4rem] shadow-[0_20px_50px_rgba(0,0,0,0.05)] border-t-8 border-rose-500 max-w-5xl mx-auto transition-all hover:shadow-rose-200/60 relative overflow-hidden group">
          <div className="absolute -top-10 -right-10 p-4 opacity-[0.03] text-[15rem] font-romantic rotate-12 group-hover:rotate-6 transition-transform duration-1000">Ashu</div>
          <h2 className="text-4xl md:text-7xl font-serif-fancy text-rose-700 mb-12 flex items-center gap-8">
            <span>Mudit is Truly Sorry</span>
            <span className="text-6xl animate-pulse">🧸</span>
          </h2>
          <div className="prose prose-rose lg:prose-2xl max-w-none">
            <p className="text-2xl md:text-3xl leading-relaxed text-gray-800 whitespace-pre-line font-light italic border-l-4 border-rose-100 pl-8">
              {isLoading ? (
                <span className="flex items-center gap-6">
                  <span className="animate-spin text-4xl text-rose-500">🌸</span> Mudit is finding the words...
                </span>
              ) : apologyMsg}
            </p>
          </div>
          <div className="mt-16 pt-10 border-t border-rose-50 flex flex-col items-end">
            <p className="text-rose-300 text-sm mb-2 uppercase tracking-[0.3em] font-bold">Infinite Love,</p>
            <p className="font-romantic text-6xl text-rose-600 drop-shadow-sm">{senderName}</p>
          </div>
        </div>
      </section>

      {/* Memories Grid */}
      <section className="bg-white/30 py-32 relative z-10 border-y border-rose-100">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-5xl md:text-6xl font-serif-fancy mb-24 text-rose-900 tracking-tight">Our Story So Far</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-16">
            {memories.map((m) => (
              <div key={m.id} className="bg-white p-12 rounded-[3.5rem] shadow-xl transform transition-all hover:-translate-y-6 hover:shadow-2xl border border-rose-50 flex flex-col items-center group overflow-hidden relative">
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-rose-300 to-transparent"></div>
                <div className="text-8xl mb-10 group-hover:scale-125 transition-transform duration-500">{m.emoji}</div>
                <h3 className="text-3xl font-bold mb-6 text-rose-700 font-serif-fancy tracking-wide">{m.title}</h3>
                <p className="text-gray-500 text-xl leading-relaxed italic font-light">{m.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Heart Melting Quotes generated by Gemini */}
      <section className="container mx-auto px-6 py-40 relative z-10 text-center">
        <div className="max-w-5xl mx-auto bg-gradient-to-tr from-rose-600 to-pink-500 text-white p-20 rounded-[5rem] shadow-[0_40px_100px_rgba(225,29,72,0.4)] relative overflow-hidden group">
          <div className="absolute -top-10 -right-10 p-12 opacity-10 text-[20rem] transition-all duration-1000 group-hover:scale-110 group-hover:-rotate-12">❤️</div>
          <div className="absolute -bottom-10 -left-10 p-12 opacity-10 text-[20rem] transition-all duration-1000 group-hover:scale-110 group-hover:rotate-12">💖</div>
          
          <h2 className="text-5xl md:text-6xl font-romantic mb-16 border-b border-white/20 pb-8 tracking-widest">Why You Are My Forever</h2>
          <div className="text-2xl md:text-4xl font-light leading-[1.6] whitespace-pre-line tracking-wide italic px-4">
            {isLoading ? "Reading our stars..." : reasons}
          </div>
          <p className="mt-12 text-rose-200 text-sm italic tracking-widest uppercase">Your words met my heart even before we met in person</p>
        </div>
      </section>

      {/* The Proposal Section */}
      <section id="proposal" className="container mx-auto px-6 py-20 relative z-10">
        <ProposalSection nickname={nickname} fullName={fullName} senderName={senderName} />
      </section>

      {/* Footer */}
      <footer className="text-center py-20 opacity-50">
        <div className="flex justify-center gap-8 mb-8 text-3xl animate-pulse">
          <span>💍</span><span>✨</span><span>🥂</span>
        </div>
        <p className="text-sm tracking-[0.8em] text-rose-500 uppercase font-black">THIS IS JUST THE BEGINNING, {fullName.toUpperCase()}</p>
        <p className="mt-4 text-xs text-rose-300">Started on {anniversaryDate}</p>
      </footer>
    </div>
  );
};

export default App;
