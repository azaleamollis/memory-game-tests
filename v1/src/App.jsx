import React, { useState, useEffect } from 'react';
import { Sparkles, RotateCcw } from 'lucide-react';

const EMOJI_PAIRS = ['🎨', '🎭', '🎪', '🎯', '🎲', '🎸', '🚀', '⚡'];

const MemoryGame = () => {
  const [cards, setCards] = useState([]);
  const [flipped, setFlipped] = useState([]);
  const [matched, setMatched] = useState([]);
  const [moves, setMoves] = useState(0);
  const [won, setWon] = useState(false);

  useEffect(() => {
    initializeGame();
  }, []);

  const initializeGame = () => {
    const shuffled = [...EMOJI_PAIRS, ...EMOJI_PAIRS]
      .sort(() => Math.random() - 0.5)
      .map((emoji, index) => ({ id: index, emoji }));
    setCards(shuffled);
    setFlipped([]);
    setMatched([]);
    setMoves(0);
    setWon(false);
  };

  useEffect(() => {
    if (flipped.length === 2) {
      setMoves(m => m + 1);
      const [first, second] = flipped;
      if (cards[first].emoji === cards[second].emoji) {
        setMatched([...matched, first, second]);
        setFlipped([]);
        if (matched.length + 2 === cards.length) {
          setTimeout(() => setWon(true), 500);
        }
      } else {
        setTimeout(() => setFlipped([]), 1000);
      }
    }
  }, [flipped, cards, matched]);

  const handleCardClick = (index) => {
    if (flipped.length === 2 || flipped.includes(index) || matched.includes(index)) {
      return;
    }
    setFlipped([...flipped, index]);
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-8 relative overflow-hidden"
         style={{
           background: 'linear-gradient(135deg, #667eea 0%, #764ba2 50%, #f093fb 100%)',
         }}>
      
      {/* Animated background elements */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-yellow-300 rounded-full blur-3xl animate-pulse" 
             style={{ animationDuration: '4s' }}></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-pink-300 rounded-full blur-3xl animate-pulse"
             style={{ animationDuration: '6s', animationDelay: '2s' }}></div>
      </div>

      <div className="relative z-10 text-center max-w-4xl w-full">
        {/* Header */}
        <div className="mb-8 animate-fade-in">
          <h1 className="text-6xl font-black text-white mb-3 tracking-tight"
              style={{
                fontFamily: '"Space Mono", monospace',
                textShadow: '4px 4px 0px rgba(0,0,0,0.2), 8px 8px 20px rgba(0,0,0,0.3)'
              }}>
            MEMORY MATCH
          </h1>
          <p className="text-xl text-white/90 font-medium tracking-wide"
             style={{ fontFamily: '"Courier New", monospace' }}>
            Find all the pairs • {moves} moves
          </p>
        </div>

        {/* Game Board */}
        <div className="grid grid-cols-4 gap-4 mb-8 max-w-2xl mx-auto">
          {cards.map((card, index) => {
            const isFlipped = flipped.includes(index) || matched.includes(index);
            const isMatched = matched.includes(index);
            
            return (
              <button
                key={card.id}
                onClick={() => handleCardClick(index)}
                className="relative aspect-square rounded-2xl transition-all duration-300 transform hover:scale-105"
                style={{
                  transformStyle: 'preserve-3d',
                  animation: `float ${3 + (index % 3)}s ease-in-out infinite`,
                  animationDelay: `${index * 0.1}s`,
                  cursor: isFlipped ? 'default' : 'pointer'
                }}
              >
                {/* Card Back */}
                <div
                  className="absolute inset-0 rounded-2xl flex items-center justify-center transition-all duration-500"
                  style={{
                    background: 'linear-gradient(135deg, #ffd89b 0%, #19547b 100%)',
                    backfaceVisibility: 'hidden',
                    transform: isFlipped ? 'rotateY(180deg)' : 'rotateY(0deg)',
                    boxShadow: '0 10px 30px rgba(0,0,0,0.3), inset 0 -2px 10px rgba(0,0,0,0.2)'
                  }}
                >
                  <Sparkles className="w-12 h-12 text-white/80" strokeWidth={2.5} />
                </div>

                {/* Card Front */}
                <div
                  className="absolute inset-0 rounded-2xl flex items-center justify-center transition-all duration-500"
                  style={{
                    background: isMatched 
                      ? 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)'
                      : 'linear-gradient(135deg, #a8edea 0%, #fed6e3 100%)',
                    backfaceVisibility: 'hidden',
                    transform: isFlipped ? 'rotateY(0deg)' : 'rotateY(-180deg)',
                    boxShadow: isMatched 
                      ? '0 0 40px rgba(240, 147, 251, 0.8), 0 10px 30px rgba(0,0,0,0.3)'
                      : '0 10px 30px rgba(0,0,0,0.3)',
                  }}
                >
                  <span className="text-6xl drop-shadow-lg animate-bounce-subtle">
                    {card.emoji}
                  </span>
                </div>
              </button>
            );
          })}
        </div>

        {/* Controls */}
        <button
          onClick={initializeGame}
          className="group px-8 py-4 rounded-full font-bold text-lg transition-all duration-300 transform hover:scale-110 active:scale-95 flex items-center gap-3 mx-auto"
          style={{
            background: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
            color: 'white',
            boxShadow: '0 10px 30px rgba(245, 87, 108, 0.4), inset 0 -2px 10px rgba(0,0,0,0.2)',
            fontFamily: '"Space Mono", monospace',
          }}
        >
          <RotateCcw className="w-5 h-5 group-hover:rotate-180 transition-transform duration-500" />
          NEW GAME
        </button>

        {/* Win Modal */}
        {won && (
          <div className="fixed inset-0 flex items-center justify-center z-50 animate-fade-in">
            <div className="absolute inset-0 bg-black/60 backdrop-blur-sm"></div>
            <div className="relative rounded-3xl p-12 text-center transform animate-bounce-in max-w-md"
                 style={{
                   background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                   boxShadow: '0 20px 60px rgba(0,0,0,0.5)'
                 }}>
              <div className="text-8xl mb-6 animate-bounce">🎉</div>
              <h2 className="text-5xl font-black text-white mb-4"
                  style={{
                    fontFamily: '"Space Mono", monospace',
                    textShadow: '3px 3px 0px rgba(0,0,0,0.3)'
                  }}>
                YOU WON!
              </h2>
              <p className="text-2xl text-white/90 mb-8 font-medium">
                Completed in {moves} moves
              </p>
              <button
                onClick={initializeGame}
                className="px-8 py-4 rounded-full font-bold text-lg transition-all duration-300 transform hover:scale-110 active:scale-95"
                style={{
                  background: 'white',
                  color: '#667eea',
                  boxShadow: '0 10px 30px rgba(255,255,255,0.3)',
                  fontFamily: '"Space Mono", monospace',
                }}
              >
                PLAY AGAIN
              </button>
            </div>
          </div>
        )}
      </div>

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Space+Mono:wght@400;700&display=swap');
        
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-10px); }
        }
        
        @keyframes fade-in {
          from { opacity: 0; transform: translateY(-20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        
        @keyframes bounce-in {
          0% { transform: scale(0.3); opacity: 0; }
          50% { transform: scale(1.05); }
          70% { transform: scale(0.9); }
          100% { transform: scale(1); opacity: 1; }
        }
        
        @keyframes bounce-subtle {
          0%, 100% { transform: scale(1); }
          50% { transform: scale(1.1); }
        }
        
        .animate-fade-in {
          animation: fade-in 0.6s ease-out;
        }
        
        .animate-bounce-in {
          animation: bounce-in 0.6s cubic-bezier(0.68, -0.55, 0.265, 1.55);
        }
        
        .animate-bounce-subtle {
          animation: bounce-subtle 2s ease-in-out infinite;
        }
      `}</style>
    </div>
  );
};

export default MemoryGame;
