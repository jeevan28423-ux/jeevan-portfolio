import { useEffect, useRef, useState } from 'react';

function Button({ text = "Let's Talk", onClick, href, type = 'button', className = '', disabled = false }) {
  const letters = text.split('');

  const [tapped, setTapped] = useState(false);
  const timerRef = useRef(null);

  useEffect(() => {
    return () => clearTimeout(timerRef.current);
  }, []);

  /* Touch and pen: play the hover animation for a moment after the tap.
     Mouse users already get the real hover. */
  const handlePointerDown = (event) => {
    if (disabled || event.pointerType === 'mouse') return;

    setTapped(true);
    clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => setTapped(false), 700);
  };

  const baseClasses =
    'relative inline-grid cursor-pointer place-items-center overflow-hidden rounded-full border border-foreground bg-foreground px-[30px] py-[14px] font-[inherit] text-[13px] font-bold tracking-[0.5px] text-background uppercase no-underline [-webkit-tap-highlight-color:transparent] focus-visible:outline-2 focus-visible:outline-solid focus-visible:outline-accent focus-visible:outline-offset-4 disabled:cursor-not-allowed disabled:opacity-60';

  const content = (
    <>
      <span className="absolute inset-0 grid place-content-center bg-foreground text-background transition-transform duration-300 ease-[cubic-bezier(0.87,0,0.13,1)] group-hover:translate-y-full group-data-[tapped=true]:translate-y-full motion-reduce:transition-none">
        {text}
      </span>

      <span className="inline-flex text-background" aria-hidden="true">
        {letters.map((letter, index) => (
          <span
            key={index}
            style={{ '--d': `${index < 10 ? index * 0.05 : 0}s` }}
            className={`inline-block opacity-0 transition-[translate,opacity] duration-[250ms] ease-[cubic-bezier(0.87,0,0.13,1)] group-hover:translate-y-0 group-hover:opacity-100 group-hover:[transition-delay:var(--d)] group-data-[tapped=true]:translate-y-0 group-data-[tapped=true]:opacity-100 group-data-[tapped=true]:[transition-delay:var(--d)] motion-reduce:transition-none ${
              index % 2 === 0 ? '-translate-y-[15px]' : 'translate-y-[15px]'
            }`}
          >
            {letter === ' ' ? '\u00A0' : letter}
          </span>
        ))}
      </span>
    </>
  );

  if (href) {
    return (
      <a
        href={href}
        data-tapped={tapped}
        onPointerDown={handlePointerDown}
        className={`group ${baseClasses} ${className}`}
      >
        {content}
      </a>
    );
  }

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      data-tapped={tapped}
      onPointerDown={handlePointerDown}
      className={`${disabled ? '' : 'group'} ${baseClasses} ${className}`}
    >
      {content}
    </button>
  );
}

export default Button;