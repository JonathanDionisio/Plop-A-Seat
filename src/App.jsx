// Switches between the menu, the level list and the game, and remembers progress.
import { useEffect, useState } from 'react';
import { PlopProvider, Button, Loader } from '@plop-ui/react';
import MainMenu from './components/MainMenu.jsx';
import LevelSelect from './components/LevelSelect.jsx';
import Level from './components/Level.jsx';
import LEVELS from './data/levels.json';
import { unlock, play as playSound } from './audio/sound.js';
import { loadTheme, saveTheme } from './game/theme.js';
import { loadProgress, saveProgress } from './game/progress.js';

const TIPS = [
  'Left and right belong to the passenger.',
  'The clock starts on your first move.',
  'Tap a given object to take it back.',
];

export default function App() {
  const [done, setDone] = useState(loadProgress);
  const [screen, setScreen] = useState('menu');
  const [current, setCurrent] = useState(() => Math.min(loadProgress(), LEVELS.length - 1));
  const [attempt, setAttempt] = useState(0);
  const [loading, setLoading] = useState('Opening the game');
  const level = LEVELS[current];
  const [theme, setTheme] = useState(loadTheme);
  const toggleTheme = () => {
    const next = theme === 'dark' ? 'light' : 'dark';
    setTheme(next);
    saveTheme(next);
  };

  // Sound starts with the first tap. Buttons click; the game itself has its own sounds.
  useEffect(() => {
    const click = (e) => {
      unlock();
      const button = e.target.closest?.('button');
      if (button && !button.closest('.play, .dock')) playSound('click');
    };
    // A soft tick when the mouse moves onto something. Touch screens have no hover, and dragging stays quiet.
    const hover = (e) => {
      if (e.pointerType !== 'mouse' || e.buttons) return;
      const item = e.target.closest?.('button, li[data-passenger]');
      if (item && !item.disabled && !item.contains(e.relatedTarget)) playSound('hover');
    };
    document.addEventListener('pointerover', hover);
    document.addEventListener('pointerdown', unlock, true);
    document.addEventListener('click', click, true);
    return () => {
      document.removeEventListener('pointerover', hover);
      document.removeEventListener('pointerdown', unlock, true);
      document.removeEventListener('click', click, true);
    };
  }, []);

  useEffect(() => {
    if (!loading) return;
    const t = setTimeout(() => setLoading(null), 1400); // long enough to see the loader
    return () => clearTimeout(t);
  }, [loading]);

  const play = (index) => {
    setCurrent(index);
    setAttempt(attempt + 1);
    setScreen('game');
    setLoading(`Boarding the ${LEVELS[index].title.toLowerCase()}`);
  };

  const handleWin = () => {
    const next = Math.max(done, current + 1);
    setDone(next);
    saveProgress(next);
  };

  return (
    <PlopProvider surface="notebook" theme={theme} className="page">
      <main>
        {loading ? (
          <div className="loading"><Loader variant="card" kind="buddy" label={loading} tips={TIPS} paper="lined" /></div>
        ) : screen === 'menu' ? (
          <MainMenu theme={theme} onToggleTheme={toggleTheme} hasProgress={done > 0} onLevels={() => setScreen('levels')}
            onPlay={() => play(Math.min(done, LEVELS.length - 1))} />
        ) : screen === 'levels' ? (
          <LevelSelect levels={LEVELS} done={done} selected={current} onSelect={setCurrent} onPlay={play} onBack={() => setScreen('menu')} />
        ) : (
          <>
            <nav>
              <Button size="sm" variant="plain" onClick={() => setScreen('levels')}>← Levels</Button>
              <Button size="sm" variant="plain" onClick={() => setScreen('menu')}>Main menu</Button>
            </nav>
            <h2>{level.title} <em>{level.level}</em></h2>
            {/* key resets the seats for each new attempt */}
            <Level key={attempt} level={level} isLast={current === LEVELS.length - 1}
              onWin={handleWin} onNext={() => play(current + 1)} onRetry={() => play(current)} />
          </>
        )}
      </main>
    </PlopProvider>
  );
}
