import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import { useGame } from '../context/GameContext';
import LanguageToggle from '../components/LanguageToggle';
import './RoleReveal.css';

export default function RoleReveal() {
  const { t, language, isRTL } = useLanguage();
  const { players, imposterIndex, currentWord, currentPlayerIndex, setCurrentPlayerIndex } = useGame();
  const [revealed, setRevealed] = useState(false);
  const navigate = useNavigate();

  const isImposter = currentPlayerIndex === imposterIndex;
  const isLastPlayer = currentPlayerIndex === players.length - 1;

  const handleReveal = () => {
    if (!revealed) {
      setRevealed(true);
    }
  };

  const handleNext = () => {
    setRevealed(false);
    if (isLastPlayer) {
      navigate('/discussion');
    } else {
      setCurrentPlayerIndex(currentPlayerIndex + 1);
    }
  };

  return (
    <div className={`role-reveal ${isRTL ? 'rtl' : ''}`}>
      <LanguageToggle />

      <div className="reveal-content">
        <h1>{t.roleReveal.title}</h1>

        <div className="player-indicator">
          <span>{t.roleReveal.instruction}</span>
          <strong>{players[currentPlayerIndex]}</strong>
        </div>

        <div className={`reveal-card ${revealed ? 'revealed' : ''}`} onClick={handleReveal}>
          {!revealed ? (
            <div className="card-hidden">
              <span className="tap-icon">👆</span>
              <p>{t.roleReveal.tapToReveal}</p>
            </div>
          ) : (
            <div className={`card-revealed ${isImposter ? 'imposter' : ''}`}>
              {isImposter ? (
                <>
                  <span className="role-icon">🕵️</span>
                  <p className="role-text">{t.roleReveal.youAreImposter}</p>
                </>
              ) : (
                <>
                  <p className="word-label">{t.roleReveal.yourWord}</p>
                  <p className="word-text">{currentWord[language]}</p>
                  <p className="word-translation">
                    {language === 'en' ? currentWord.ar : currentWord.en}
                  </p>
                </>
              )}
            </div>
          )}
        </div>

        <div className="progress">
          {players.map((_, index) => (
            <div
              key={index}
              className={`progress-dot ${index < currentPlayerIndex ? 'done' : ''} ${index === currentPlayerIndex ? 'current' : ''}`}
            />
          ))}
        </div>

        {revealed && (
          <button className="next-btn" onClick={handleNext}>
            {isLastPlayer ? t.roleReveal.startDiscussion : t.roleReveal.next}
          </button>
        )}
      </div>
    </div>
  );
}
