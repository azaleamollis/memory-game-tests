import React, { useState, useEffect } from 'react';
import { Sparkles, Star, Heart, Zap, Sun, Moon, Cloud, Flame } from 'lucide-react';

const icons = [
  { Icon: Sparkles, color: '#FF6B9D' },
  { Icon: Star, color: '#FFA500' },
  { Icon: Heart, color: '#FF4757' },
  { Icon: Zap, color: '#FFD93D' },
  { Icon: Sun, color: '#FF8B4D' },
  { Icon: Moon, color: '#A78BFA' },
  { Icon: Cloud, color: '#6BCF7F' },
  { Icon: Flame, color: '#FF5733' }
];

const MemoryGame = () => {
  const [cards, setCards] = useState([]);
  const [flipped, setFlipped] = useState([]);
  const [matched, setMatched] = useState([]);
  const [moves, setMoves] = useState(0);
  const [gameWon, setGameWon] = useState(false);

  useEffect(() => {
    initializeGame();
  }, []);

  const initializeGame = () => {
    const deck = [...icons, ...icons].map((item, index) => ({
      ...item,
      id: index,
      pairId: index % icons.length
    }));
    setCards(shuffleArray(deck));
    setFlipped([]);
    setMatched([]);
    setMoves(0);
    setGameWon(false);
  };

  const shuffleArray = (array) => {
    const newArray = [...array];
    for (let i = newArray.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [newArray[i], newArray[j]] = [newArray[j], newArray[i]];
    }
    return newArray;
  };

  const handleCardClick = (id) => {
    if (flipped.length === 2 || flipped.includes(id) || matched.includes(id)) {
      return;
    }

    const newFlipped = [...flipped, id];
    setFlipped(newFlipped);

    if (newFlipped.length === 2) {
      setMoves(moves + 1);
      const [firstId, secondId] = newFlipped;
      const firstCard = cards.find(c => c.id === firstId);
      const secondCard = cards.find(c => c.id === secondId);

      if (firstCard.pairId === secondCard.pairId) {
        setTimeout(() => {
          setMatched([...matched, firstId, secondId]);
          setFlipped([]);
          if (matched.length + 2 === cards.length) {
            setGameWon(true);
          }
        }, 600);
      } else {
        setTimeout(() => {
          setFlipped([]);
        }, 1000);
      }
    }
  };

  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 50%, #f093fb 100%)',
      padding: '2rem',
      fontFamily: '"Fredoka", "Comic Sans MS", cursive'
    }}>
      <style>
        {`
          @import url('https://fonts.googleapis.com/css2?family=Fredoka:wght@400;600;700&display=swap');
          
          @keyframes float {
            0%, 100% { transform: translateY(0px); }
            50% { transform: translateY(-10px); }
          }
          
          @keyframes sparkle {
            0%, 100% { opacity: 1; transform: scale(1); }
            50% { opacity: 0.7; transform: scale(1.1); }
          }
          
          @keyframes flip {
            0% { transform: rotateY(0deg); }
            100% { transform: rotateY(180deg); }
          }
          
          @keyframes flipBack {
            0% { transform: rotateY(180deg); }
            100% { transform: rotateY(0deg); }
          }
          
          @keyframes celebrate {
            0%, 100% { transform: scale(1) rotate(0deg); }
            25% { transform: scale(1.1) rotate(-5deg); }
            75% { transform: scale(1.1) rotate(5deg); }
          }
          
          .card {
            transition: transform 0.3s ease, box-shadow 0.3s ease;
          }
          
          .card:hover:not(.matched):not(.flipped) {
            transform: translateY(-5px);
            box-shadow: 0 15px 40px rgba(0,0,0,0.3);
          }
          
          .flipped {
            animation: flip 0.6s ease forwards;
          }
          
          .matched {
            animation: celebrate 0.6s ease;
          }
        `}
      </style>

      <div style={{
        maxWidth: '900px',
        margin: '0 auto'
      }}>
        {/* Header */}
        <div style={{
          textAlign: 'center',
          marginBottom: '2.5rem',
          animation: 'float 3s ease-in-out infinite'
        }}>
          <h1 style={{
            fontSize: '4rem',
            fontWeight: '700',
            color: 'white',
            textShadow: '4px 4px 0px rgba(0,0,0,0.2)',
            margin: '0 0 1rem 0',
            letterSpacing: '2px'
          }}>
            Memory Match
          </h1>
          <div style={{
            fontSize: '1.5rem',
            color: 'rgba(255,255,255,0.95)',
            fontWeight: '600',
            textShadow: '2px 2px 0px rgba(0,0,0,0.1)'
          }}>
            Moves: {moves}
          </div>
        </div>

        {/* Game Won Message */}
        {gameWon && (
          <div style={{
            background: 'rgba(255,255,255,0.95)',
            borderRadius: '20px',
            padding: '2rem',
            marginBottom: '2rem',
            textAlign: 'center',
            boxShadow: '0 20px 60px rgba(0,0,0,0.3)',
            animation: 'sparkle 1s ease-in-out infinite'
          }}>
            <div style={{
              fontSize: '3rem',
              fontWeight: '700',
              color: '#667eea',
              marginBottom: '1rem'
            }}>
              🎉 You Won! 🎉
            </div>
            <div style={{
              fontSize: '1.3rem',
              color: '#555',
              marginBottom: '1.5rem'
            }}>
              Completed in {moves} moves!
            </div>
            <button
              onClick={initializeGame}
              style={{
                background: 'linear-gradient(135deg, #667eea, #764ba2)',
                color: 'white',
                border: 'none',
                borderRadius: '15px',
                padding: '1rem 2.5rem',
                fontSize: '1.2rem',
                fontWeight: '600',
                cursor: 'pointer',
                fontFamily: 'inherit',
                boxShadow: '0 10px 30px rgba(102,126,234,0.4)',
                transition: 'transform 0.2s ease'
              }}
              onMouseEnter={(e) => e.target.style.transform = 'scale(1.05)'}
              onMouseLeave={(e) => e.target.style.transform = 'scale(1)'}
            >
              Play Again
            </button>
          </div>
        )}

        {/* Game Grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(4, 1fr)',
          gap: '1.5rem',
          marginBottom: '2rem'
        }}>
          {cards.map((card) => {
            const isFlipped = flipped.includes(card.id);
            const isMatched = matched.includes(card.id);
            const { Icon } = card;

            return (
              <div
                key={card.id}
                className={`card ${isFlipped || isMatched ? 'flipped' : ''} ${isMatched ? 'matched' : ''}`}
                onClick={() => handleCardClick(card.id)}
                style={{
                  aspectRatio: '1',
                  background: isFlipped || isMatched 
                    ? 'white'
                    : 'linear-gradient(135deg, rgba(255,255,255,0.95), rgba(255,255,255,0.85))',
                  borderRadius: '20px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  cursor: isMatched ? 'default' : 'pointer',
                  boxShadow: '0 10px 30px rgba(0,0,0,0.2)',
                  position: 'relative',
                  overflow: 'hidden',
                  opacity: isMatched ? 0.7 : 1
                }}
              >
                {isFlipped || isMatched ? (
                  <Icon 
                    size={64} 
                    color={card.color}
                    strokeWidth={2.5}
                  />
                ) : (
                  <div style={{
                    fontSize: '3rem',
                    opacity: 0.4
                  }}>
                    ?
                  </div>
                )}
                
                {/* Decorative corner accent */}
                {!isFlipped && !isMatched && (
                  <div style={{
                    position: 'absolute',
                    top: '10px',
                    right: '10px',
                    width: '30px',
                    height: '30px',
                    borderRadius: '50%',
                    background: 'linear-gradient(135deg, #FFD93D, #FFA500)',
                    opacity: 0.3
                  }} />
                )}
              </div>
            );
          })}
        </div>

        {/* Reset Button */}
        <div style={{ textAlign: 'center' }}>
          <button
            onClick={initializeGame}
            style={{
              background: 'rgba(255,255,255,0.95)',
              color: '#667eea',
              border: 'none',
              borderRadius: '15px',
              padding: '1rem 2rem',
              fontSize: '1.1rem',
              fontWeight: '600',
              cursor: 'pointer',
              fontFamily: 'inherit',
              boxShadow: '0 10px 30px rgba(0,0,0,0.2)',
              transition: 'transform 0.2s ease, background 0.2s ease'
            }}
            onMouseEnter={(e) => {
              e.target.style.transform = 'scale(1.05)';
              e.target.style.background = 'white';
            }}
            onMouseLeave={(e) => {
              e.target.style.transform = 'scale(1)';
              e.target.style.background = 'rgba(255,255,255,0.95)';
            }}
          >
            New Game
          </button>
        </div>
      </div>
    </div>
  );
};

export default MemoryGame;
