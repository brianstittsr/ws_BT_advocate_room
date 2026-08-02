'use client';

import React, { useEffect, useRef, useState } from 'react';

import { cn } from '@/lib/utils';
import { type Choice, type Scene, type Stats, type StatKey, statNames } from '@/lib/game-data';

interface GameScreenProps {
  scene: Scene;
  sceneIndex: number;
  totalScenes: number;
  stats: Stats;
  soundOn: boolean;
  diceValue: string;
  currentChoice: Choice | null;
  onChoose: (index: number) => void;
  onReplay: () => void;
  onContinue: () => void;
}

const runes = ['Ⅰ', 'Ⅱ', 'Ⅲ'];

export default function GameScreen({
  scene,
  sceneIndex,
  totalScenes,
  stats,
  soundOn,
  diceValue,
  currentChoice,
  onChoose,
  onReplay,
  onContinue,
}: GameScreenProps): React.JSX.Element {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [showMediaFallback, setShowMediaFallback] = useState(true);

  useEffect(() => {
    setShowMediaFallback(true);
    if (videoRef.current) {
      videoRef.current.load();
    }
  }, [scene]);

  const handleCanPlay = () => {
    setShowMediaFallback(false);
    videoRef.current?.play().catch(() => {
      // Autoplay may be blocked; the fallback still provides a visual.
    });
  };

  return (
    <section className="game" id="gameScreen">
      <aside className="character-panel">
        <div className="portrait">
          <span>BT</span>
          <i></i>
        </div>
        <div>
          <p className="eyebrow">Your role</p>
          <h2>The Caregiver</h2>
          <p className="role-copy">Devoted, capable—and carrying more than you say.</p>
        </div>
        <div className="stat-list" id="stats">
          {(Object.entries(stats) as [StatKey, number][]).map(([key, value]) => (
            <div className="stat" key={key}>
              <div className="stat-head">
                <span>{statNames[key]}</span>
                <strong>{value}/10</strong>
              </div>
              <div className="track">
                <div
                  className="fill"
                  style={{ width: `${value * 10}%` }}
                />
              </div>
            </div>
          ))}
        </div>
        <div className="inventory">
          <p className="eyebrow">Inner resources</p>
          <div className="resource">
            <span>◌</span>
            <div>
              <strong>One pause</strong>
              <small>Use it when the room feels too small.</small>
            </div>
          </div>
          <div className="resource">
            <span>◇</span>
            <div>
              <strong>Your voice</strong>
              <small>It may feel quiet. It still counts.</small>
            </div>
          </div>
        </div>
      </aside>

      <section className="story-panel">
        <div className="scene-media" id="sceneMedia">
          <video
            ref={videoRef}
            muted={!soundOn}
            playsInline
            loop
            src={scene.video}
            onCanPlay={handleCanPlay}
            onError={() => setShowMediaFallback(true)}
            className={cn(showMediaFallback && 'hidden')}
          />
          <div
            className={cn('media-fallback', !showMediaFallback && 'hidden')}
            id="mediaFallback"
          >
            <div className="scene-figures">
              <i></i>
              <i></i>
            </div>
          </div>
          <div className="media-shade" />
          <div className="scene-label">
            <span>
              Scene {sceneIndex + 1} of {totalScenes}
            </span>
            <strong>{scene.title}</strong>
          </div>
          <div className="ai-badge">
            <span></span> Cinematic story scene
          </div>
        </div>

        <div className="narrator-card">
          <div className="narrator-icon">A</div>
          <div>
            <p className="eyebrow">The Advocate · Your guide</p>
            <p>{scene.narration}</p>
          </div>
        </div>

        <div
          className={cn('choice-area', currentChoice && 'hidden')}
          id="choiceArea"
        >
          <div className="choice-heading">
            <div>
              <p className="eyebrow">Choose your response</p>
              <h2>{scene.prompt}</h2>
            </div>
            <div className="d20-mini">
              <span>d20</span>
              <strong>{diceValue}</strong>
            </div>
          </div>
          <div className="choices" id="choices">
            {scene.choices.map((choice, index) => (
              <button
                key={index}
                className="choice"
                onClick={() => onChoose(index)}
              >
                <span className="rune">{runes[index]}</span>
                <strong>{choice.title}</strong>
                <small>{choice.hint}</small>
              </button>
            ))}
          </div>
        </div>

        {currentChoice && (
          <div className="consequence" id="consequence">
            <div className="consequence-top">
              <span>The moment shifts</span>
              <button id="replayButton" onClick={onReplay}>
                ↶ Explore another choice
              </button>
            </div>
            <h2>{currentChoice.result}</h2>
            <p>{currentChoice.body}</p>
            <div className="impact-row" id="impactRow">
              {(Object.entries(currentChoice.delta) as [StatKey, number][])
                .filter(([, value]) => value !== 0)
                .map(([key, value]) => (
                  <span
                    key={key}
                    className={cn('impact', value > 0 ? 'positive' : 'negative')}
                  >
                    {statNames[key]} {value > 0 ? '+' : ''}
                    {value}
                  </span>
                ))}
            </div>
            <div className="reflection">
              <strong>Advocate’s reflection</strong>
              <p>{currentChoice.reflection}</p>
            </div>
            <button className="primary" onClick={onContinue}>
              Continue the story <span>→</span>
            </button>
          </div>
        )}
      </section>
    </section>
  );
}
