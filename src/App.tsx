import React, { useState, useEffect, useCallback } from 'react';
import Game from './components/Game';

const App: React.FC = () => {
  const [gameState, setGameState] = useState<'menu' | 'playing' | 'gameOver'>('menu');
  const [score, setScore] = useState(0);
  const [highScore, setHighScore] = useState(0);

  useEffect(() => {
    const savedHighScore = localStorage.getItem('platformerHighScore');
    if (savedHighScore) {
      setHighScore(parseInt(savedHighScore));
    }
  }, []);

  const startGame = () => {
    setGameState('playing');
    setScore(0);
  };

  const endGame = useCallback((finalScore: number) => {
    setGameState('gameOver');
    setScore(finalScore);
    if (finalScore > highScore) {
      setHighScore(finalScore);
      localStorage.setItem('platformerHighScore', finalScore.toString());
    }
  }, [highScore]);

  const appStyles: React.CSSProperties = {
    minHeight: '100vh',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    padding: '20px',
    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    color: 'white',
    fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
    overflowX: 'hidden'
  };

  const headerStyles: React.CSSProperties = {
    textAlign: 'center',
    marginBottom: '30px',
    maxWidth: '800px'
  };

  const titleStyles: React.CSSProperties = {
    fontSize: '2.8rem',
    marginBottom: '10px',
    background: 'linear-gradient(45deg, #ff6b6b, #ffd93d)',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
    backgroundClip: 'text',
    textShadow: '3px 3px 0 rgba(0,0,0,0.2)'
  };

  const gameContainerStyles: React.CSSProperties = {
    background: 'rgba(0, 0, 0, 0.3)',
    backdropFilter: 'blur(10px)',
    borderRadius: '20px',
    padding: '30px',
    width: '100%',
    maxWidth: '900px',
    margin: '20px auto',
    boxShadow: '0 20px 60px rgba(0,0,0,0.3)',
    border: '1px solid rgba(255,255,255,0.1)'
  };

  const menuStyles: React.CSSProperties = {
    textAlign: 'center',
    animation: 'fadeIn 0.5s ease'
  };

  const controlsInfoStyles: React.CSSProperties = {
    background: 'rgba(255,255,255,0.1)',
    borderRadius: '15px',
    padding: '25px',
    margin: '30px 0',
    display: 'flex',
    flexDirection: 'column',
    gap: '15px',
    alignItems: 'center'
  };

  const controlItemStyles: React.CSSProperties = {
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
    flexWrap: 'wrap',
    justifyContent: 'center'
  };

  const keyStyles: React.CSSProperties = {
    background: 'linear-gradient(145deg, #2d3748, #4a5568)',
    padding: '8px 15px',
    borderRadius: '8px',
    fontFamily: 'monospace',
    fontWeight: 'bold',
    boxShadow: '0 4px 0 rgba(0,0,0,0.2)',
    minWidth: '60px',
    textAlign: 'center'
  };

  const buttonStyles: React.CSSProperties = {
    background: 'linear-gradient(45deg, #ff6b6b, #ff8e53)',
    border: 'none',
    color: 'white',
    padding: '18px 45px',
    fontSize: '1.3rem',
    borderRadius: '50px',
    cursor: 'pointer',
    margin: '15px',
    fontWeight: 'bold',
    transition: 'all 0.3s ease',
    boxShadow: '0 8px 25px rgba(255,107,107,0.3)'
  };

  const menuButtonStyles: React.CSSProperties = {
    ...buttonStyles,
    background: 'linear-gradient(45deg, #4ecdc4, #44a08d)'
  };

  const highScoreStyles: React.CSSProperties = {
    fontSize: '1.5rem',
    margin: '25px 0',
    padding: '15px',
    background: 'rgba(255,255,255,0.1)',
    borderRadius: '15px',
    display: 'inline-block'
  };

  const gameOverButtonsStyles: React.CSSProperties = {
    display: 'flex',
    justifyContent: 'center',
    flexWrap: 'wrap',
    gap: '20px',
    marginTop: '30px'
  };

  return (
    <div style={appStyles}>
      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        
        button:hover {
          transform: translateY(-3px);
          box-shadow: 0 12px 30px rgba(255,107,107,0.4);
        }
        
        button:active {
          transform: translateY(1px);
        }
        
        @media (max-width: 768px) {
          .title { font-size: 2.2rem; }
          .game-container { padding: 20px; margin: 10px; }
          .controls-info { padding: 15px; }
          kbd { padding: 6px 12px; min-width: 50px; }
          button { padding: 15px 35px; font-size: 1.1rem; }
          .high-score { font-size: 1.2rem; }
        }
        
        @media (max-width: 480px) {
          .title { font-size: 1.8rem; }
          .control-item { flex-direction: column; gap: 5px; }
          .game-over-buttons { flex-direction: column; align-items: center; }
        }
      `}</style>
      
      <header style={headerStyles}>
        <h1 style={titleStyles}>🚀 Platformer Runner</h1>
        <p style={{ fontSize: '1.2rem', opacity: 0.9, maxWidth: '600px', margin: '0 auto' }}>
          Automatically run, jump over obstacles, and survive as long as you can!
        </p>
      </header>

      <main style={gameContainerStyles}>
        {gameState === 'menu' && (
          <div style={menuStyles}>
            <h2>Controls:</h2>
            <div style={controlsInfoStyles}>
              <div style={controlItemStyles}>
                <kbd style={keyStyles}>SPACE</kbd>
                <span>or</span>
                <kbd style={keyStyles}>UP</kbd>
                <span>or</span>
                <kbd style={keyStyles}>W</kbd>
                <span>→ Jump</span>
              </div>
              <div style={controlItemStyles}>
                <kbd style={keyStyles}>DOWN</kbd>
                <span>or</span>
                <kbd style={keyStyles}>S</kbd>
                <span>→ Slide</span>
              </div>
              <div style={controlItemStyles}>
                <kbd style={keyStyles}>CLICK/TAP</kbd>
                <span>→ Jump</span>
              </div>
            </div>
            <button style={buttonStyles} onClick={startGame}>
              Start Game
            </button>
            <div style={highScoreStyles}>
              🏆 High Score: <span style={{ color: '#ffd93d', fontWeight: 'bold', fontSize: '2rem' }}>{highScore}</span>
            </div>
          </div>
        )}

        {gameState === 'playing' && (
          <Game
            onGameOver={endGame}
            currentScore={score}
            setScore={setScore}
          />
        )}

        {gameState === 'gameOver' && (
          <div style={menuStyles}>
            <h2>Game Over!</h2>
            <div style={highScoreStyles}>
              <p>Your Score: <span style={{ color: '#ffd93d', fontWeight: 'bold', fontSize: '2rem' }}>{score}</span></p>
              <p>High Score: <span style={{ color: '#ffd93d', fontWeight: 'bold', fontSize: '2rem' }}>{highScore}</span></p>
            </div>
            <div style={gameOverButtonsStyles}>
              <button style={buttonStyles} onClick={startGame}>
                Play Again
              </button>
              <button style={menuButtonStyles} onClick={() => setGameState('menu')}>
                Back to Menu
              </button>
            </div>
          </div>
        )}
      </main>

      <footer style={{ marginTop: '40px', textAlign: 'center', opacity: 0.8, fontSize: '0.9rem', maxWidth: '800px' }}>
        <p>Use keyboard or touch controls to jump and slide. Avoid obstacles!</p>
      </footer>
    </div>
  );
};

export default App;