import React, { useEffect, useState } from 'react';

interface SplashScreenProps {
  onComplete: () => void;
}

export const SplashScreen: React.FC<SplashScreenProps> = ({ onComplete }) => {
  const [exiting, setExiting] = useState(false);

  useEffect(() => {
    const fadeTimer = window.setTimeout(() => setExiting(true), 2100);
    const doneTimer = window.setTimeout(() => onComplete(), 2600);
    return () => {
      window.clearTimeout(fadeTimer);
      window.clearTimeout(doneTimer);
    };
  }, [onComplete]);

  const handleSkip = () => {
    setExiting(true);
    window.setTimeout(() => onComplete(), 350);
  };

  return (
    <div
      className={`splash-overlay ${exiting ? 'exiting' : ''}`}
      onClick={handleSkip}
      role="region"
      aria-label="Movira splash screen"
    >
      <div className="splash-ring" aria-hidden="true" />
      <div className="splash-ring-inner" aria-hidden="true" />
      <div className="splash-glow" aria-hidden="true" />

      <div
        style={{
          position: 'relative',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          textAlign: 'center',
          padding: '0 28px',
          maxWidth: 380,
        }}
      >
        <div className="splash-logo-wrap" style={{ marginBottom: 22 }}>
          <img
            src="./movira-logo.png"
            alt="Movira Folk Dance Academy logo"
            style={{
              width: 132,
              height: 132,
              borderRadius: 32,
              objectFit: 'cover',
              border: '2px solid rgba(247, 198, 107, 0.7)',
              boxShadow: '0 18px 40px rgba(0, 0, 0, 0.45)',
            }}
          />
        </div>

        <h1
          className="splash-title"
          style={{
            margin: 0,
            fontSize: 38,
            fontWeight: 900,
            letterSpacing: 1.5,
            background: 'linear-gradient(135deg, #FFFFFF 0%, #F7C66B 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
          }}
        >
          MOVIRA
        </h1>

        <p
          className="splash-tagline"
          style={{
            margin: '8px 0 0',
            fontSize: 15,
            fontWeight: 600,
            color: 'rgba(255, 245, 235, 0.92)',
            letterSpacing: 0.3,
          }}
        >
          Where Every Step Carries Tradition
        </p>

        <div
          className="splash-loader"
          style={{
            marginTop: 26,
            display: 'flex',
            alignItems: 'center',
            gap: 8,
            fontSize: 11,
            fontWeight: 700,
            letterSpacing: 1.2,
            textTransform: 'uppercase',
            color: 'rgba(247, 198, 107, 0.85)',
          }}
        >
          <span>Folk Dance Academy</span>
          <span>•</span>
          <span>Tap to Enter</span>
        </div>
      </div>
    </div>
  );
};
