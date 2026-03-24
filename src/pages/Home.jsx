import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import { useGame } from '../context/GameContext';
import LanguageToggle from '../components/LanguageToggle';
import './Home.css';

export default function Home() {
  const { t, isRTL } = useLanguage();
  const { playerCount, setPlayerCount, category, setCategory } = useGame();
  const [showRules, setShowRules] = useState(false);
  const navigate = useNavigate();

  const categories = ['locations', 'jobs', 'animals', 'food', 'sports', 'movies'];

  const handleStart = () => {
    navigate('/setup');
  };

  return (
    <div className={`home ${isRTL ? 'rtl' : ''}`}>
      <LanguageToggle />

      <div className="home-content">
        <div className="logo">
          <span className="logo-icon">🕵️</span>
          <h1>{t.home.title}</h1>
        </div>
        <p className="subtitle">{t.home.subtitle}</p>

        <div className="settings">
          <div className="setting-group">
            <label>{t.home.playersLabel}</label>
            <div className="player-selector">
              {[3, 4, 5, 6, 7, 8, 9, 10].map(num => (
                <button
                  key={num}
                  className={`player-btn ${playerCount === num ? 'active' : ''}`}
                  onClick={() => setPlayerCount(num)}
                >
                  {num}
                </button>
              ))}
            </div>
          </div>

          <div className="setting-group">
            <label>{t.home.categoryLabel}</label>
            <div className="category-grid">
              {categories.map(cat => (
                <button
                  key={cat}
                  className={`category-btn ${category === cat ? 'active' : ''}`}
                  onClick={() => setCategory(cat)}
                >
                  {t.categories[cat]}
                </button>
              ))}
            </div>
          </div>
        </div>

        <button className="start-btn" onClick={handleStart}>
          {t.home.startGame}
        </button>

        <button className="rules-btn" onClick={() => setShowRules(!showRules)}>
          {t.home.howToPlay}
        </button>

        {showRules && (
          <div className="rules">
            <ul>
              {t.home.rules.map((rule, index) => (
                <li key={index}>{rule}</li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </div>
  );
}
