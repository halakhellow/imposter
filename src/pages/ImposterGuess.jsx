import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import { useGame } from '../context/GameContext';
import LanguageToggle from '../components/LanguageToggle';
import './ImposterGuess.css';

export default function ImposterGuess() {
  const { t, isRTL } = useLanguage();
  const { players, imposterIndex, category, setImposterGuess, imposterWasCaught } = useGame();
  const [guess, setGuess] = useState('');
  const [showGuessInput, setShowGuessInput] = useState(false);
  const navigate = useNavigate();

  const wasCaught = imposterWasCaught();

  useEffect(() => {
    if (!wasCaught) {
      navigate('/results', { replace: true });
    }
  }, [wasCaught, navigate]);

  if (!wasCaught) {
    return null;
  }

  const handleSubmit = () => {
    setImposterGuess(guess.trim() || null);
    navigate('/results');
  };

  const handleSkip = () => {
    setImposterGuess(null);
    navigate('/results');
  };

  return (
    <div className={`imposter-guess ${isRTL ? 'rtl' : ''}`}>
      <LanguageToggle />

      <div className="guess-content">
        {!showGuessInput ? (
          <div className="pass-device-screen">
            <div className="caught-banner">
              <span className="caught-icon">🎯</span>
              <h1>{t.imposterGuess.title}</h1>
              <p className="caught-name">{players[imposterIndex]}</p>
              <p className="caught-subtitle">{t.imposterGuess.subtitle}</p>
            </div>

            <div className="pass-instruction">
              <span className="pass-icon">📱</span>
              <p>{t.imposterGuess.passDevice}</p>
              <strong>{players[imposterIndex]}</strong>
            </div>

            <button className="ready-btn" onClick={() => setShowGuessInput(true)}>
              {t.playerSetup.continue}
            </button>
          </div>
        ) : (
          <div className="guess-input-screen">
            <div className="guess-header">
              <span className="detective-icon">🕵️</span>
              <h1>{players[imposterIndex]}</h1>
              <p>{t.imposterGuess.guessPrompt}</p>
            </div>

            <div className="category-hint">
              <span className="hint-label">{t.imposterGuess.category}:</span>
              <span className="hint-value">{t.categories[category]}</span>
            </div>

            <div className="guess-form">
              <input
                type="text"
                value={guess}
                onChange={(e) => setGuess(e.target.value)}
                placeholder={t.imposterGuess.inputPlaceholder}
                className="guess-input"
                autoFocus
              />

              <button
                className="submit-btn"
                onClick={handleSubmit}
                disabled={!guess.trim()}
              >
                {t.imposterGuess.submit}
              </button>

              <button className="skip-btn" onClick={handleSkip}>
                {t.imposterGuess.skip}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
