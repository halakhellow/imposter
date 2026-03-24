import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import { useGame } from '../context/GameContext';
import LanguageToggle from '../components/LanguageToggle';
import './Discussion.css';

export default function Discussion() {
  const { t, isRTL } = useLanguage();
  const { players } = useGame();
  const [timeLeft, setTimeLeft] = useState(180);
  const [isRunning, setIsRunning] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    if (!isRunning || timeLeft <= 0) return;

    const timer = setInterval(() => {
      setTimeLeft(prev => prev - 1);
    }, 1000);

    return () => clearInterval(timer);
  }, [isRunning, timeLeft]);

  const minutes = Math.floor(timeLeft / 60);
  const seconds = timeLeft % 60;

  const handleStartVoting = () => {
    navigate('/voting');
  };

  const toggleTimer = () => {
    setIsRunning(!isRunning);
  };

  const resetTimer = () => {
    setTimeLeft(180);
    setIsRunning(true);
  };

  return (
    <div className={`discussion ${isRTL ? 'rtl' : ''}`}>
      <LanguageToggle />

      <div className="discussion-content">
        <h1>{t.discussion.title}</h1>

        <div className="timer-section">
          <div className={`timer ${timeLeft <= 30 ? 'warning' : ''}`}>
            <span className="time">
              {String(minutes).padStart(2, '0')}:{String(seconds).padStart(2, '0')}
            </span>
            <span className="time-label">{t.discussion.timeRemaining}</span>
          </div>

          <div className="timer-controls">
            <button className="timer-btn" onClick={toggleTimer}>
              {isRunning ? '⏸️' : '▶️'}
            </button>
            <button className="timer-btn" onClick={resetTimer}>
              🔄
            </button>
          </div>
        </div>

        <div className="tip-box">
          <span className="tip-icon">💡</span>
          <p>{t.discussion.tip}</p>
        </div>

        <div className="players-grid">
          {players.map((player, index) => (
            <div key={index} className="player-chip">
              <span className="chip-number">{index + 1}</span>
              {player}
            </div>
          ))}
        </div>

        <button className="vote-btn" onClick={handleStartVoting}>
          {t.discussion.startVoting}
        </button>
      </div>
    </div>
  );
}
