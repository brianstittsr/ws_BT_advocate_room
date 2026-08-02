'use client';

import React from 'react';

interface WelcomeScreenProps {
  onBegin: () => void;
  onHow: () => void;
}

export default function WelcomeScreen({
  onBegin,
  onHow,
}: WelcomeScreenProps): React.JSX.Element {
  return (
    <section className="hero" id="welcomeScreen">
      <div className="hero-copy">
        <p className="eyebrow">A role-playing story about the choices no one sees</p>
        <h1>
          You carry the day.
          <br />
          <em>Who carries you?</em>
        </h1>
        <p className="lede">
          Enter a cinematic caregiver story. Make choices, witness their
          consequences, and practice a more sustainable path—without judgment.
        </p>
        <div className="hero-actions">
          <button className="primary" onClick={onBegin}>
            Begin the chapter <span>→</span>
          </button>
          <button className="text-button" onClick={onHow}>
            How this experience works
          </button>
        </div>
        <p className="safety-note">
          Fictional learning experience · Not medical advice · You can pause at
          any time
        </p>
      </div>
      <div className="hero-art" aria-hidden="true">
        <div className="moon"></div>
        <div className="hall hall-a"></div>
        <div className="hall hall-b"></div>
        <div className="figure caregiver"></div>
        <div className="figure loved-one"></div>
        <div className="floating-card card-one">
          Compassion <strong>8</strong>
        </div>
        <div className="floating-card card-two">
          Energy <strong>6</strong>
        </div>
        <div className="die">20</div>
      </div>
    </section>
  );
}
