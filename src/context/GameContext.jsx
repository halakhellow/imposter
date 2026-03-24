import { createContext, useContext, useState } from "react";
import { words } from "../data/words";

const GameContext = createContext();

export function GameProvider({ children }) {
  const [playerCount, setPlayerCount] = useState(3);
  const [category, setCategory] = useState("locations");
  const [players, setPlayers] = useState([]);
  const [imposterIndex, setImposterIndex] = useState(null);
  const [currentWord, setCurrentWord] = useState(null);
  const [currentPlayerIndex, setCurrentPlayerIndex] = useState(0);
  const [votes, setVotes] = useState({});
  const [votingPlayerIndex, setVotingPlayerIndex] = useState(0);
  const [imposterGuess, setImposterGuess] = useState(null);

  const startGame = () => {
    const categoryWords = words[category];
    const randomWord =
      categoryWords[Math.floor(Math.random() * categoryWords.length)];
    const randomImposter = Math.floor(Math.random() * players.length);

    setCurrentWord(randomWord);
    setImposterIndex(randomImposter);
    setCurrentPlayerIndex(0);
    setVotes({});
    setVotingPlayerIndex(0);
    setImposterGuess(null);
  };

  const resetGame = () => {
    setPlayers([]);
    setImposterIndex(null);
    setCurrentWord(null);
    setCurrentPlayerIndex(0);
    setVotes({});
    setVotingPlayerIndex(0);
    setImposterGuess(null);
  };

  const addVote = (voterIndex, votedForIndex) => {
    setVotes((prev) => ({ ...prev, [voterIndex]: votedForIndex }));
  };

  const getVoteResults = () => {
    const voteCounts = {};
    players.forEach((_, index) => {
      voteCounts[index] = 0;
    });
    Object.values(votes).forEach((votedFor) => {
      voteCounts[votedFor]++;
    });
    return voteCounts;
  };

  const getMostVotedPlayer = () => {
    const voteCounts = getVoteResults();
    let maxVotes = 0;
    let mostVoted = null;

    Object.entries(voteCounts).forEach(([index, count]) => {
      if (count > maxVotes) {
        maxVotes = count;
        mostVoted = parseInt(index);
      }
    });

    return mostVoted;
  };

  const imposterWasCaught = () => {
    return getMostVotedPlayer() === imposterIndex;
  };

  const isGuessCorrect = () => {
    if (!imposterGuess || !currentWord) return false;
    const guess = imposterGuess.toLowerCase().trim();
    return guess === currentWord.en.toLowerCase() || guess === currentWord.ar;
  };

  const didPlayersWin = () => {
    const caught = imposterWasCaught();
    if (!caught) return false;
    return !isGuessCorrect();
  };

  return (
    <GameContext.Provider
      value={{
        playerCount,
        setPlayerCount,
        category,
        setCategory,
        players,
        setPlayers,
        imposterIndex,
        currentWord,
        currentPlayerIndex,
        setCurrentPlayerIndex,
        votes,
        votingPlayerIndex,
        setVotingPlayerIndex,
        imposterGuess,
        setImposterGuess,
        startGame,
        resetGame,
        addVote,
        getVoteResults,
        getMostVotedPlayer,
        imposterWasCaught,
        isGuessCorrect,
        didPlayersWin,
      }}
    >
      {children}
    </GameContext.Provider>
  );
}

export const useGame = () => useContext(GameContext);
