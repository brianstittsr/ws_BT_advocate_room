'use client';

import React, { useMemo } from 'react';

import { type Stats, type StatKey, statNames } from '@/lib/game-data';

interface EndingScreenProps {
  stats: Stats;
  onRestart: () => void;
  onSummary: () => void;
}

export default function EndingScreen({
  stats,
  onRestart,
  onSummary,
}: EndingScreenProps): React.JSX.Element {
  const total = useMemo(
    () => Object.values(stats).reduce((a, b) => a + b, 0),
    [stats]
  );

  const title = useMemo(() => {
    if (total >= 23) return 'You made room for two people.';
    if (total >= 18) return 'You found a more sustainable step.';
    return 'You recognized the weight.';
  }, [total]);

  const bestStat = useMemo(
    () =>
      (Object.entries(stats) as [StatKey, number][]).sort(
        (a, b) => b[1] - a[1]
      )[0][0],
    [stats]
  );

  const [practiceTitle, practiceBody] = useMemo(() => {
    const practices: Record<StatKey, [string, string]> = {
      energy: [
        'The restorative pause',
        'Rest is part of responsible care, not a reward after every task is finished.',
      ],
      trust: [
        'Shared truth',
        'Connection grows when love and difficulty are both allowed into the room.',
      ],
      voice: [
        'Caregiver advocacy',
        'Your needs belong in the care plan because you are part of the care system.',
      ],
    };
    return practices[bestStat];
  }, [bestStat]);

  return (
    <section className="ending" id="endingScreen">
      <div className="ending-sigil">✦</div>
      <p className="eyebrow">Chapter complete</p>
      <h1>{title}</h1>
      <p className="lede">
        There was no perfect path through the hallway. There was only the chance
        to notice what each choice asked of you—and choose with more support
        next time.
      </p>
      <div className="ending-stats" id="endingStats">
        {(Object.entries(stats) as [StatKey, number][]).map(([key, value]) => (
          <span className="impact" key={key}>
            <strong>{value}/10</strong>
            <br />
            {statNames[key]}
          </span>
        ))}
      </div>
      <div className="takeaway">
        <span>The practice you unlocked</span>
        <strong>{practiceTitle}</strong>
        <p>{practiceBody}</p>
      </div>
      <div className="hero-actions">
        <button className="primary" onClick={onRestart}>
          Play a different path
        </button>
        <button className="text-button" onClick={onSummary}>
          View journey summary
        </button>
      </div>
    </section>
  );
}
