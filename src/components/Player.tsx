// src/components/Player.tsx
import React from 'react';

interface PlayerProps {
  state: 'running' | 'jumping' | 'sliding';
}

const Player: React.FC<PlayerProps> = ({ state }) => {
  const playerStyles: React.CSSProperties = {
    position: 'absolute',
    left: '20%',
    bottom: state === 'sliding' ? '50px' : state === 'jumping' ? '180px' : '80px',
    transition: 'bottom 0.3s ease, transform 0.3s ease',
    zIndex: 100,
    transform: state === 'sliding' ? 'scaleY(0.5) scaleX(1.2)' : 'none',
    transformOrigin: 'bottom center'
  };

  const playerBodyStyles: React.CSSProperties = {
    position: 'relative',
    width: '60px',
    height: '100px'
  };

  const playerHeadStyles: React.CSSProperties = {
    width: '60px',
    height: '60px',
    background: 'linear-gradient(45deg, #ff6b6b, #ff8e53)',
    borderRadius: '50%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: '2rem',
    boxShadow: '0 5px 15px rgba(0,0,0,0.3)',
    border: '3px solid white',
    transform: state === 'sliding' ? 'translateY(-10px)' : 'none'
  };

  const playerLegsStyles: React.CSSProperties = {
    position: 'absolute',
    bottom: '-10px',
    left: '50%',
    transform: 'translateX(-50%)',
    gap: '5px',
    display: state === 'sliding' ? 'none' : 'flex'
  };

  const legStyles: React.CSSProperties = {
    width: '15px',
    height: '30px',
    background: '#4ecdc4',
    borderRadius: '10px',
    animation: 'run 0.3s ease-in-out infinite alternate'
  };

  const jumpEffectStyles: React.CSSProperties = {
    position: 'absolute',
    top: '-30px',
    left: '50%',
    transform: 'translateX(-50%)',
    fontSize: '1.5rem',
    color: '#ffd93d',
    animation: 'jumpEffect 0.6s ease-out'
  };

  const slideEffectStyles: React.CSSProperties = {
    position: 'absolute',
    top: '10px',
    left: '50%',
    transform: 'translateX(-50%)',
    fontSize: '1.5rem',
    color: '#4ecdc4',
    animation: 'slideEffect 0.5s ease-out'
  };

  return (
    <div style={playerStyles}>
      <style>{`
        @keyframes run {
          from { transform: translateY(0); }
          to { transform: translateY(-10px); }
        }
        
        .player-leg.left-leg {
          animation-delay: 0.15s;
        }
        
        @keyframes jump {
          0%, 100% { bottom: 80px; }
          50% { bottom: 200px; }
        }
        
        @keyframes jumpEffect {
          from { transform: translateX(-50%) translateY(0); opacity: 1; }
          to { transform: translateX(-50%) translateY(-50px); opacity: 0; }
        }
        
        @keyframes slideEffect {
          from { opacity: 1; }
          to { opacity: 0; }
        }
        
        @media (max-width: 768px) {
          .player { left: 15%; }
          .player-body { width: 50px; height: 80px; }
          .player-head { width: 50px; height: 50px; font-size: 1.5rem; }
          .player-jumping { bottom: 150px; }
          
          @keyframes jump {
            0%, 100% { bottom: 60px; }
            50% { bottom: 160px; }
          }
        }
      `}</style>
      
      <div style={playerBodyStyles}>
        <div style={playerHeadStyles}>🤖</div>
        <div style={playerLegsStyles}>
          <div style={{ ...legStyles, animationDelay: '0.15s' }} />
          <div style={legStyles} />
        </div>
      </div>
      {state === 'jumping' && <div style={jumpEffectStyles}>↑</div>}
      {state === 'sliding' && <div style={slideEffectStyles}>⇣</div>}
    </div>
  );
};

export default Player;