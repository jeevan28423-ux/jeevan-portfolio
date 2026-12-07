import { useState } from 'react';

const TEXT_BASE =
  'col-start-1 row-start-1 transition-[opacity,translate] duration-300 ease-in-out motion-reduce:transition-opacity motion-reduce:duration-200 motion-reduce:translate-none motion-reduce:group-hover:translate-none';

const LABEL = 'text-[11px] font-semibold tracking-[1.5px] text-[#8b8178]';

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
      className="swap-card group flex min-h-[256px] w-full max-w-[500px] cursor-pointer flex-col justify-between rounded-[4px] border border-border bg-[#ebe9e3] p-7 text-[#29231f] [-webkit-tap-highlight-color:transparent] transition-transform duration-150 active:scale-[0.99] focus-visible:outline-2 focus-visible:outline-solid focus-visible:outline-accent focus-visible:outline-offset-[3px] max-[768px]:min-h-[200px] max-[768px]:p-6 motion-reduce:transition-none"
      role="button"
      tabIndex={0}
      aria-pressed={flipped}
      onClick={handleClick}
      onKeyDown={handleKeyDown}
    >
      <p className={LABEL}>A LITTLE MORE ABOUT ME</p>

      <div className="grid min-h-[85px]">
        <p
          className={`swap-card-initial ${TEXT_BASE} text-[22px] font-semibold text-[#29231f] group-hover:-translate-y-2.5 group-hover:opacity-0 ${
            flipped ? '-translate-y-2.5 opacity-0' : 'translate-y-0 opacity-100'
          }`}
        >
          {initialText}
        </p>

        <p
          className={`swap-card-final ${TEXT_BASE} pointer-events-none max-w-[85%] text-sm leading-[1.7] text-[#29231f] group-hover:translate-y-0 group-hover:opacity-100 ${
            flipped ? 'translate-y-0 opacity-100' : 'translate-y-3 opacity-0'
          }`}
        >
          {finalText}
        </p>
      </div>

      <p className={LABEL}>
        <span className="[@media(hover:none)]:hidden">HOVER TO EXPLORE ↗</span>
        <span className="hidden [@media(hover:none)]:inline">
          {flipped ? 'TAP TO GO BACK ↩' : 'TAP TO EXPLORE ↗'}
        </span>
      </p>
    </div>
  );
}

export default SwapTextCard;