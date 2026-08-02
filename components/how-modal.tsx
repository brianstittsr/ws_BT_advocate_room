'use client';

import React from 'react';

interface HowModalProps {
  onClose: () => void;
}

export default function HowModal({ onClose }: HowModalProps): React.JSX.Element {
  const handleBackdropClick = (event: React.MouseEvent<HTMLDivElement>) => {
    if (event.target === event.currentTarget) {
      onClose();
    }
  };

  return (
    <div
      className="modal"
      role="dialog"
      aria-modal="true"
      aria-labelledby="howTitle"
      onClick={handleBackdropClick}
    >
      <div className="modal-card">
        <button
          className="modal-close"
          aria-label="Close"
          onClick={onClose}
        >
          ×
        </button>
        <p className="eyebrow">How it works</p>
        <h2 id="howTitle">A story you can safely rehearse.</h2>
        <ol>
          <li>
            <strong>Enter a moment.</strong>
            <span>Watch a brief cinematic caregiver scene.</span>
          </li>
          <li>
            <strong>Choose a response.</strong>
            <span>
              There is no “bad person” answer—only different effects.
            </span>
          </li>
          <li>
            <strong>Witness the consequence.</strong>
            <span>See what changes for you and your loved one.</span>
          </li>
          <li>
            <strong>Try again.</strong>
            <span>Rehearse a healthier response before the next chapter.</span>
          </li>
        </ol>
      </div>
    </div>
  );
}
