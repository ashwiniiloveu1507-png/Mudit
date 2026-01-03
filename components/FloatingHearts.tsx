
import React, { useEffect, useState } from 'react';

const FloatingHearts: React.FC = () => {
  const [hearts, setHearts] = useState<{ id: number; left: string; duration: string; size: string; delay: string }[]>([]);

  useEffect(() => {
    // Generate a steady stream of hearts
    const createHeart = () => {
      const id = Date.now() + Math.random();
      const newHeart = {
        id,
        left: `${Math.random() * 100}%`,
        duration: `${4 + Math.random() * 6}s`,
        size: `${12 + Math.random() * 24}px`,
        delay: '0s',
      };
      
      setHearts((prev) => [...prev.slice(-40), newHeart]);
    };

    // Initial batch
    for(let i = 0; i < 20; i++) {
        setTimeout(createHeart, i * 300);
    }

    const interval = setInterval(createHeart, 800);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
      <style>
        {`
          @keyframes heartRain {
            0% { transform: translateY(-10vh) rotate(0deg); opacity: 0; }
            10% { opacity: 0.7; }
            90% { opacity: 0.7; }
            100% { transform: translateY(110vh) rotate(360deg); opacity: 0; }
          }
          .heart-particle {
            position: absolute;
            top: -10%;
            animation: heartRain linear forwards;
          }
        `}
      </style>
      {hearts.map((heart) => (
        <div
          key={heart.id}
          className="heart-particle text-rose-400 opacity-50"
          style={{
            left: heart.left,
            animationDuration: heart.duration,
            fontSize: heart.size,
          }}
        >
          ❤️
        </div>
      ))}
    </div>
  );
};

export default FloatingHearts;
