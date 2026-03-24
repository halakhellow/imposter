import { HashRouter, Routes, Route } from 'react-router-dom';
import { LanguageProvider } from './context/LanguageContext';
import { GameProvider } from './context/GameContext';
import Home from './pages/Home';
import PlayerSetup from './pages/PlayerSetup';
import RoleReveal from './pages/RoleReveal';
import Discussion from './pages/Discussion';
import Voting from './pages/Voting';
import ImposterGuess from './pages/ImposterGuess';
import Results from './pages/Results';
import './App.css';

export default function App() {
  return (
    <LanguageProvider>
      <GameProvider>
        <HashRouter>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/setup" element={<PlayerSetup />} />
            <Route path="/reveal" element={<RoleReveal />} />
            <Route path="/discussion" element={<Discussion />} />
            <Route path="/voting" element={<Voting />} />
            <Route path="/guess" element={<ImposterGuess />} />
            <Route path="/results" element={<Results />} />
          </Routes>
        </HashRouter>
      </GameProvider>
    </LanguageProvider>
  );
}
