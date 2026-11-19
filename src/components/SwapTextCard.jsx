import { useState } from 'react';

import '../styles/swap-text-card.css';

function SwapTextCard({ initialText, finalText }) {
  const [flipped, setFlipped] = useState(false);

  const toggle = () => setFlipped((previous) => !previous);

  /* Mouse users already get the hover effect, so only touch devices use tap */
  const handleClick = () => {
    const canHover = window.matchMedia('(hover: hover)').matches;

    if (!canHover) {
      toggle();
    }
  };

  /* Keyboard support: Enter or Space */
  const handleKeyDown = (event) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      toggle();
    }
  };

  return (
    <div
      className={`swap-card ${flipped ? 'is-flipped' : ''}`}
      role="button"
      tabIndex={0}
      aria-pressed={flipped}
      onClick={handleClick}
      onKeyDown={handleKeyDown}
    >
      <p className="swap-card-label">A LITTLE MORE ABOUT ME</p>

      <div className="swap-card-content">
        <p className="swap-card-initial">{initialText}</p>
        <p className="swap-card-final">{finalText}</p>
      </div>

      <p className="swap-card-label">
        <span className="swap-card-hint-hover">HOVER TO EXPLORE ↗</span>
        <span className="swap-card-hint-touch">
          {flipped ? 'TAP TO GO BACK ↩' : 'TAP TO EXPLORE ↗'}
        </span>
      </p>
    </div>
  );
}

export default SwapTextCard;