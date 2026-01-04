import React, { useEffect, useRef, useState, useCallback } from 'react';
import Player from './Player';
import Obstacle from './Obstacle';

interface GameProps {
  onGameOver: (score: number) => void;
  currentScore: number;
  setScore: React.Dispatch<React.SetStateAction<number>>;
}

interface GameElement {
  id: number;
  type: 'spike' | 'gap' | 'flying' | 'slide';
  x: number;
  passed: boolean;
}

const Game: React.FC<GameProps> = ({ onGameOver, currentScore, setScore }) => {
  const gameRef = useRef<HTMLDivElement>(null);
  const animationRef = useRef<number>(0);
  const lastTimeRef = useRef<number>(0);
  const obstacleIdRef = useRef<number>(0);

  const [playerState, setPlayerState] = useState<'running' | 'jumping' | 'sliding'>('running');
  const [gameSpeed, setGameSpeed] = useState(5);
  const [obstacles, setObstacles] = useState<GameElement[]>([]);
  const [isGameActive, setIsGameActive] = useState(true);
  const [gameWidth, setGameWidth] = useState(800);

  useEffect(() => {
    const updateSize = () => {
      if (gameRef.current) {
        const width = Math.min(800, gameRef.current.clientWidth - 40);
        setGameWidth(width);
      }
    };

    updateSize();
    window.addEventListener('resize', updateSize);
    return () => window.removeEventListener('resize', updateSize);
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!isGameActive) return;

      switch (e.key.toLowerCase()) {
        case ' ':
        case 'arrowup':
        case 'w':
          if (playerState === 'running') {
            setPlayerState('jumping');
            setTimeout(() => setPlayerState('running'), 600);
          }
          break;
        case 'arrowdown':
        case 's':
          if (playerState === 'running') {
            setPlayerState('sliding');
            setTimeout(() => setPlayerState('running'), 500);
          }
          break;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isGameActive, playerState]);

  const handleTap = useCallback(() => {
    if (!isGameActive || playerState !== 'running') return;
    setPlayerState('jumping');
    setTimeout(() => setPlayerState('running'), 600);
  }, [isGameActive, playerState]);

  const handleSwipeDown = useCallback(() => {
    if (!isGameActive || playerState !== 'running') return;
    setPlayerState('sliding');
    setTimeout(() => setPlayerState('running'), 500);
  }, [isGameActive, playerState]);

  const gameLoop = useCallback((timestamp: number) => {
    if (!lastTimeRef.current) lastTimeRef.current = timestamp;
    const deltaTime = timestamp - lastTimeRef.current;
    lastTimeRef.current = timestamp;

    if (isGameActive) {

      setScore(prev => prev + Math.floor(deltaTime * 0.01));

      if (currentScore > 1000 && gameSpeed < 8) setGameSpeed(8);
      if (currentScore > 2500 && gameSpeed < 10) setGameSpeed(10);
      if (currentScore > 5000 && gameSpeed < 12) setGameSpeed(12);

      if (Math.random() < 0.02) {
        const types: GameElement['type'][] = ['spike', 'gap', 'flying', 'slide'];
        const type = types[Math.floor(Math.random() * types.length)];
        
        setObstacles(prev => [
          ...prev,
          {
            id: obstacleIdRef.current++,
            type,
            x: gameWidth,
            passed: false
          }
        ]);
      }

      setObstacles(prev => 
        prev
          .map(obs => ({
            ...obs,
            x: obs.x - gameSpeed * (deltaTime * 0.1)
          }))
          .filter(obs => obs.x > -100)
          .map(obs => {

            if (!obs.passed && obs.x < gameWidth * 0.3) {
              return { ...obs, passed: true };
            }
            return obs;
          })
      );

      const playerX = gameWidth * 0.2;
      const playerY = playerState === 'jumping' ? 100 : playerState === 'sliding' ? 250 : 200;
      const playerWidth = 60;

      obstacles.forEach(obs => {
        if (obs.x < playerX + playerWidth && obs.x + 80 > playerX) {
          let collision = false;
          
          switch (obs.type) {
            case 'spike':
              if (playerY > 150) collision = true;
              break;
            case 'gap':
              if (playerY < 250) collision = true;
              break;
            case 'flying':
              if (playerY > 120 && playerY < 180) collision = true;
              break;
            case 'slide':
              if (playerY > 150 && playerState !== 'sliding') collision = true;
              break;
          }

          if (collision) {
            setIsGameActive(false);
            setTimeout(() => onGameOver(currentScore), 500);
          }
        }
      });
    }

    animationRef.current = requestAnimationFrame(gameLoop);
  }, [isGameActive, gameSpeed, obstacles, playerState, currentScore, gameWidth, setScore, onGameOver]);

  useEffect(() => {
    animationRef.current = requestAnimationFrame(gameLoop);
    return () => cancelAnimationFrame(animationRef.current);
  }, [gameLoop]);

  const gameStyles: React.CSSProperties = {
    position: 'relative',
    margin: '0 auto',
    width: '100%',
    maxWidth: '800px'
  };

  const gameHeaderStyles: React.CSSProperties = {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    background: 'rgba(0,0,0,0.5)',
    padding: '15px 25px',
    borderRadius: '15px 15px 0 0',
    marginBottom: '0'
  };

  const scoreDisplayStyles: React.CSSProperties = {
    fontSize: '1.3rem',
    fontWeight: 'bold',
    background: 'linear-gradient(45deg, #4ecdc4, #44a08d)',
    padding: '10px 20px',
    borderRadius: '10px',
    minWidth: '140px',
    textAlign: 'center'
  };

  const gameAreaStyles: React.CSSProperties = {
    position: 'relative',
    height: '400px',
    width: `${gameWidth}px`,
    background: 'linear-gradient(to bottom, #87CEEB, #E0F7FF)',
    borderRadius: '0 0 15px 15px',
    overflow: 'hidden',
    margin: '0 auto',
    border: '3px solid rgba(255,255,255,0.2)'
  };

  const groundStyles: React.CSSProperties = {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: '80px',
    background: 'linear-gradient(to right, #8B4513, #A0522D)',
    display: 'flex',
    overflow: 'hidden'
  };

  const controlsHintStyles: React.CSSProperties = {
    textAlign: 'center',
    marginTop: '20px',
    padding: '15px',
    background: 'rgba(255,255,255,0.1)',
    borderRadius: '10px',
    fontSize: '1.1rem'
  };

  const gameOverOverlayStyles: React.CSSProperties = {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    background: 'rgba(255,0,0,0.1)',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    animation: 'flash 0.5s ease'
  };

  return (
    <div 
      style={gameStyles}
      ref={gameRef}
      onClick={handleTap}
      onTouchStart={handleTap}
      onTouchMove={(e) => {
        if (e.touches[0].clientY > window.innerHeight * 0.6) {
          handleSwipeDown();
        }
      }}
    >
      <style>{`
        @keyframes groundMove {
          from { transform: translateX(0); }
          to { transform: translateX(-40px); }
        }
        
        @keyframes flash {
          0%, 100% { opacity: 0.3; }
          50% { opacity: 0.7; }
        }
        
        @keyframes crash {
          0% { transform: scale(1); opacity: 0; }
          50% { transform: scale(1.5); opacity: 1; }
          100% { transform: scale(1); opacity: 0.5; }
        }
        
        .ground-segment {
          flex: 0 0 50px;
          height: 100%;
          background: repeating-linear-gradient(
            90deg,
            #8B4513,
            #8B4513 20px,
            #A0522D 20px,
            #A0522D 40px
          );
          animation: groundMove 1s linear infinite;
        }
        
        @media (max-width: 768px) {
          .game-area { touch-action: manipulation; }
          .controls-hint { font-size: 1rem; padding: 10px; }
          .score-display { font-size: 1.1rem; padding: 8px 15px; min-width: 120px; }
        }
      `}</style>
      
      <div style={gameHeaderStyles}>
        <div style={scoreDisplayStyles}>Score: {currentScore}</div>
        <div style={scoreDisplayStyles}>Speed: {gameSpeed}</div>
      </div>

      <div style={gameAreaStyles}>
       
        <div style={groundStyles}>
          {Array.from({ length: Math.ceil(gameWidth / 50) }).map((_, i) => (
            <div key={i} className="ground-segment" style={{ animationDelay: `${i * 0.1}s` }} />
          ))}
        </div>

        
        <Player state={playerState} />

        
        {obstacles.map(obs => (
          <Obstacle key={obs.id} type={obs.type} x={obs.x} />
        ))}

      
        {!isGameActive && (
          <div style={gameOverOverlayStyles}>
            <div style={{
              fontSize: '5rem',
              animation: 'crash 0.5s ease-out'
            }}>💥</div>
          </div>
        )}
      </div>

      <div style={controlsHintStyles}>
        <p>Tap/Click to jump • Swipe down/S key to slide</p>
      </div>
    </div>
  );
};

export default Game;