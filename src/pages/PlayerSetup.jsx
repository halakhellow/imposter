import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import { useGame } from '../context/GameContext';
import LanguageToggle from '../components/LanguageToggle';
import './PlayerSetup.css';

export default function PlayerSetup() {
  const { t, isRTL } = useLanguage();
  const { playerCount, setPlayers, startGame } = useGame();
  const [names, setNames] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const initialNames = Array(playerCount).fill('').map((_, i) =>
      `${t.playerSetup.placeholder} ${i + 1}`
    );
    setNames(initialNames);
  }, [playerCount, t.playerSetup.placeholder]);

  const handleNameChange = (index, value) => {
    const newNames = [...names];
    newNames[index] = value;
    setNames(newNames);
  };

  const handleContinue = () => {
    const validNames = names.map((name, i) =>
      name.trim() || `${t.playerSetup.placeholder} ${i + 1}`
    );
    setPlayers(validNames);
    startGame();
    navigate('/reveal');
  };

  return (
    <div className={`player-setup ${isRTL ? 'rtl' : ''}`}>
      <LanguageToggle />

      <div className="setup-content">
        <h1>{t.playerSetup.title}</h1>

        <div className="names-list">
          {names.map((name, index) => (
            <div key={index} className="name-input-wrapper">
              <span className="player-number">{index + 1}</span>
              <input
                type="text"
                value={name}
                onChange={(e) => handleNameChange(index, e.target.value)}
                placeholder={`${t.playerSetup.placeholder} ${index + 1}`}
                className="name-input"
              />
            </div>
          ))}
        </div>

        <div className="setup-actions">
          <button className="back-btn" onClick={() => navigate('/')}>
            {t.playerSetup.back}
          </button>
          <button className="continue-btn" onClick={handleContinue}>
            {t.playerSetup.continue}
          </button>
        </div>
      </div>
    </div>
  );
}
