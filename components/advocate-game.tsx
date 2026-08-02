'use client';

import React, { useCallback, useMemo, useState } from 'react';

import {
  initialStats,
  scenes,
  type Choice,
  type HistoryItem,
  type Scene,
  type StatKey,
  type Stats,
} from '@/lib/game-data';
import GameScreen from './game-screen';
import EndingScreen from './ending-screen';
import HowModal from './how-modal';
import WelcomeScreen from './welcome-screen';

type Screen = 'welcome' | 'game' | 'ending';

export default function AdvocateGame(): React.JSX.Element {
  const [screen, setScreen] = useState<Screen>('welcome');
  const [sceneIndex, setSceneIndex] = useState<number>(0);
  const [stats, setStats] = useState<Stats>({ ...initialStats });
  const [history, setHistory] = useState<HistoryItem[]>([]);
  const [currentChoice, setCurrentChoice] = useState<Choice | null>(null);
  const [diceValue, setDiceValue] = useState<string>('—');
  const [soundOn, setSoundOn] = useState<boolean>(false);
  const [howModalOpen, setHowModalOpen] = useState<boolean>(false);

  const currentScene: Scene = useMemo(
    () => scenes[sceneIndex],
    [sceneIndex]
  );

  const clampStat = useCallback(
    (value: number): number => Math.max(0, Math.min(10, value)),
    []
  );

  const handleBegin = useCallback(() => {
    setScreen('game');
    setSceneIndex(0);
  }, []);

  const handleHow = useCallback(() => {
    setHowModalOpen(true);
  }, []);

  const handleCloseHow = useCallback(() => {
    setHowModalOpen(false);
  }, []);

  const handleChoose = useCallback(
    (index: number) => {
      const choice = currentScene.choices[index];
      setDiceValue(String(choice.roll));
      setStats((prev) => {
        const next: Stats = { ...prev };
        (Object.keys(choice.delta) as StatKey[]).forEach((key) => {
          next[key] = clampStat(next[key] + choice.delta[key]);
        });
        return next;
      });
      setHistory((prev) => [...prev, { scene: sceneIndex, choice: index }]);
      setCurrentChoice(choice);
    },
    [currentScene, sceneIndex, clampStat]
  );

  const handleReplay = useCallback(() => {
    const last = history[history.length - 1];
    if (!last || !currentChoice) return;

    const choice = scenes[last.scene].choices[last.choice];
    setStats((prev) => {
      const next: Stats = { ...prev };
      (Object.keys(choice.delta) as StatKey[]).forEach((key) => {
        next[key] = clampStat(next[key] - choice.delta[key]);
      });
      return next;
    });
    setHistory((prev) => prev.slice(0, -1));
    setCurrentChoice(null);
    setDiceValue('—');
  }, [history, currentChoice, clampStat]);

  const handleContinue = useCallback(() => {
    setCurrentChoice(null);
    setDiceValue('—');
    if (sceneIndex < scenes.length - 1) {
      setSceneIndex((prev) => prev + 1);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      setScreen('ending');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, [sceneIndex]);

  const handleRestart = useCallback(() => {
    setScreen('game');
    setSceneIndex(0);
    setStats({ ...initialStats });
    setHistory([]);
    setCurrentChoice(null);
    setDiceValue('—');
  }, []);

  const handleSummary = useCallback(() => {
    const summary = history
      .map(
        (h, i) =>
          `${i + 1}. ${scenes[h.scene].title}: ${scenes[h.scene].choices[h.choice].title}`
      )
      .join('\n');
    window.alert(summary || 'No choices made yet.');
  }, [history]);

  const handleSoundToggle = useCallback(() => {
    setSoundOn((prev) => !prev);
  }, []);

  const chapterLabel =
    screen === 'game'
      ? `Chapter 5 · ${currentScene.title}`
      : 'Chapter 5 · The Split';

  return (
    <div className="shell">
      <header className="topbar">
        <a className="brand" href="#" aria-label="The Advocate Room home">
          <span className="brand-mark">AR</span>
          <span>
            <strong>The Advocate Room</strong>
            <small>Caregiver story quest</small>
          </span>
        </a>
        <div className="top-actions">
          <button
            className="sound-button"
            aria-pressed={soundOn}
            onClick={handleSoundToggle}
          >
            {soundOn ? '♪ Sound on' : '♪ Ambient sound'}
          </button>
          <span className="chapter-pill">{chapterLabel}</span>
        </div>
      </header>

      <main>
        {screen === 'welcome' && (
          <WelcomeScreen onBegin={handleBegin} onHow={handleHow} />
        )}
        {screen === 'game' && (
          <GameScreen
            scene={currentScene}
            sceneIndex={sceneIndex}
            totalScenes={scenes.length}
            stats={stats}
            soundOn={soundOn}
            diceValue={diceValue}
            currentChoice={currentChoice}
            onChoose={handleChoose}
            onReplay={handleReplay}
            onContinue={handleContinue}
          />
        )}
        {screen === 'ending' && (
          <EndingScreen
            stats={stats}
            onRestart={handleRestart}
            onSummary={handleSummary}
          />
        )}
      </main>

      {howModalOpen && <HowModal onClose={handleCloseHow} />}
    </div>
  );
}
