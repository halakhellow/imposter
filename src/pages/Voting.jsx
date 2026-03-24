import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import { useGame } from '../context/GameContext';
import LanguageToggle from '../components/LanguageToggle';
import './Voting.css';

export default function Voting() {
  const { t, isRTL } = useLanguage();
  const { players, votingPlayerIndex, setVotingPlayerIndex, addVote } = useGame();
  const [selectedPlayer, setSelectedPlayer] = useState(null);
  const navigate = useNavigate();

  const isLastVoter = votingPlayerIndex === players.length - 1;

  const handleVote = () => {
    if (selectedPlayer === null) return;

    addVote(votingPlayerIndex, selectedPlayer);

    if (isLastVoter) {
      navigate('/guess');
    } else {
      setVotingPlayerIndex(votingPlayerIndex + 1);
      setSelectedPlayer(null);
    }
  };

  return (
    <div className={`voting ${isRTL ? 'rtl' : ''}`}>
      <LanguageToggle />

      <div className="voting-content">
        <h1>{t.voting.title}</h1>

        <div className="voter-info">
          <span className="voter-name">{players[votingPlayerIndex]}</span>
          <span className="voter-label">{t.voting.playerVoting}</span>
        </div>

        <p className="voting-prompt">{t.voting.whoIsImposter}</p>

        <div className="voting-options">
          {players.map((player, index) => (
            <button
              key={index}
              className={`vote-option ${selectedPlayer === index ? 'selected' : ''} ${index === votingPlayerIndex ? 'disabled' : ''}`}
              onClick={() => index !== votingPlayerIndex && setSelectedPlayer(index)}
              disabled={index === votingPlayerIndex}
            >
              <span className="option-number">{index + 1}</span>
              <span className="option-name">{player}</span>
              {selectedPlayer === index && <span className="check-mark">✓</span>}
            </button>
          ))}
        </div>

        <div className="voting-progress">
          {players.map((_, index) => (
            <div
              key={index}
              className={`progress-dot ${index < votingPlayerIndex ? 'done' : ''} ${index === votingPlayerIndex ? 'current' : ''}`}
            />
          ))}
        </div>

        <button
          className="confirm-vote-btn"
          onClick={handleVote}
          disabled={selectedPlayer === null}
        >
          {t.voting.confirmVotes}
        </button>
      </div>
    </div>
  );
}
