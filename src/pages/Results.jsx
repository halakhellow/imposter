import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import { useGame } from '../context/GameContext';
import LanguageToggle from '../components/LanguageToggle';
import './Results.css';

export default function Results() {
  const { t, language, isRTL } = useLanguage();
  const {
    players,
    imposterIndex,
    currentWord,
    imposterGuess,
    getVoteResults,
    imposterWasCaught,
    isGuessCorrect,
    didPlayersWin,
    resetGame
  } = useGame();
  const navigate = useNavigate();

  useEffect(() => {
    if (!currentWord || players.length === 0) {
      navigate('/', { replace: true });
    }
  }, [currentWord, players, navigate]);

  if (!currentWord || players.length === 0) {
    return null;
  }

  const playersWon = didPlayersWin();
  const wasCaught = imposterWasCaught();
  const guessedCorrectly = isGuessCorrect();
  const voteResults = getVoteResults();

  const handlePlayAgain = () => {
    navigate('/setup');
  };

  const handleBackToHome = () => {
    resetGame();
    navigate('/');
  };

  return (
    <div className={`results ${isRTL ? 'rtl' : ''}`}>
      <LanguageToggle />

      <div className="results-content">
        <div className={`result-banner ${playersWon ? 'players-win' : 'imposter-wins'}`}>
          <span className="result-icon">{playersWon ? '🎉' : '🕵️'}</span>
          <h1>{playersWon ? t.results.playersWin : t.results.imposterWins}</h1>
          {wasCaught && guessedCorrectly && (
            <p className="result-subtitle">{t.results.guessedCorrectly}</p>
          )}
          {!wasCaught && (
            <p className="result-subtitle">{t.results.imposterEscaped}</p>
          )}
        </div>

        <div className="reveal-info">
          <div className="info-card">
            <span className="info-label">{t.results.imposterWas}</span>
            <span className="info-value imposter-name">{players[imposterIndex]}</span>
            <span className={`caught-status ${wasCaught ? 'caught' : 'escaped'}`}>
              {wasCaught ? t.results.imposterCaught : t.results.imposterEscaped}
            </span>
          </div>

          {wasCaught && (
            <div className="info-card guess-card">
              <span className="info-label">{t.results.imposterGuessed}</span>
              {imposterGuess ? (
                <>
                  <span className={`info-value guess ${guessedCorrectly ? 'correct' : 'wrong'}`}>
                    "{imposterGuess}"
                  </span>
                  <span className={`guess-result ${guessedCorrectly ? 'correct' : 'wrong'}`}>
                    {guessedCorrectly ? t.results.correctGuess : t.results.wrongGuess}
                  </span>
                </>
              ) : (
                <span className="info-value no-guess">{t.results.noGuess}</span>
              )}
            </div>
          )}

          <div className="info-card">
            <span className="info-label">{t.results.wordWas}</span>
            <span className="info-value word">{currentWord[language]}</span>
            <span className="info-translation">
              {language === 'en' ? currentWord.ar : currentWord.en}
            </span>
          </div>
        </div>

        <div className="vote-breakdown">
          <h2>{t.voting.title}</h2>
          <div className="votes-list">
            {players.map((player, index) => (
              <div
                key={index}
                className={`vote-item ${index === imposterIndex ? 'is-imposter' : ''}`}
              >
                <div className="vote-player">
                  <span className="vote-number">{index + 1}</span>
                  <span className="vote-name">{player}</span>
                  {index === imposterIndex && <span className="imposter-badge">🕵️</span>}
                </div>
                <div className="vote-count">
                  {voteResults[index]} {t.voting.votes}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="results-actions">
          <button className="play-again-btn" onClick={handlePlayAgain}>
            {t.results.playAgain}
          </button>
          <button className="home-btn" onClick={handleBackToHome}>
            {t.results.backToHome}
          </button>
        </div>
      </div>
    </div>
  );
}
