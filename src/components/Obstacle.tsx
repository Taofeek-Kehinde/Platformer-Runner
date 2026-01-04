import React from 'react';

interface ObstacleProps {
  type: 'spike' | 'gap' | 'flying' | 'slide';
  x: number;
}

const Obstacle: React.FC<ObstacleProps> = ({ type, x }) => {
  const getObstacleStyles = (): React.CSSProperties => {
    const baseStyles: React.CSSProperties = {
      position: 'absolute',
      width: '80px',
      transition: 'left 0.1s linear',
      zIndex: 50,
      left: `${x}px`,
      animation: 'obstacleEnter 0.3s ease-out'
    };

    switch (type) {
      case 'spike':
        return {
          ...baseStyles,
          height: '40px',
          bottom: '0px',
          background: 'linear-gradient(45deg, #ff4757, #ff3838)',
          clipPath: 'polygon(50% 0%, 0% 100%, 100% 100%)',
          display: 'flex',
          alignItems: 'flex-end',
          justifyContent: 'center',
          paddingBottom: '5px',
          color: 'white',
          fontSize: '1.2rem',
          borderRadius: '5px 5px 0 0'
        };
      case 'gap':
        return {
          ...baseStyles,
          width: '150px',
          height: '100px',
          bottom: '0px',
          background: 'linear-gradient(to bottom, transparent, #8B4513)',
          position: 'relative',
          overflow: 'hidden'
        };
      case 'flying':
        return {
          ...baseStyles,
          height: '60px',
          bottom: '180px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: '2.5rem',
          animation: 'obstacleEnter 0.3s ease-out, fly 2s ease-in-out infinite'
        };
      case 'slide':
        return {
          ...baseStyles,
          height: '30px',
          bottom: '0px',
          background: 'linear-gradient(45deg, #ff9f43, #ffaf60)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          color: 'white',
          fontSize: '1.5rem',
          borderRadius: '10px 10px 0 0'
        };
      default:
        return baseStyles;
    }
  };

  const getContent = () => {
    switch (type) {
      case 'spike':
        return '🔺🔺🔺';
      case 'gap':
        return (
          <>
            <div style={{
              position: 'absolute',
              top: 0,
              left: 0,
              right: 0,
              height: '20px',
              background: 'linear-gradient(to right, #8B4513, #A0522D)'
            }} />
            <div style={{
              position: 'absolute',
              bottom: 0,
              left: 0,
              right: 0,
              height: '20px',
              background: 'linear-gradient(to right, #8B4513, #A0522D)'
            }} />
          </>
        );
      case 'flying':
        return '🦅';
      case 'slide':
        return '▁▁▁';
      default:
        return null;
    }
  };

  return (
    <>
      <style>{`
        @keyframes obstacleEnter {
          from { transform: translateX(100px); opacity: 0; }
          to { transform: translateX(0); opacity: 1; }
        }
        
        @keyframes fly {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-20px); }
        }
        
        @media (max-width: 768px) {
          .obstacle { width: 60px; }
          .gap { width: 120px; }
          .flying { font-size: 2rem; }
          .spike, .slide-obstacle { font-size: 1rem; }
        }
      `}</style>
      <div style={getObstacleStyles()}>
        {getContent()}
      </div>
    </>
  );
};

export default Obstacle;