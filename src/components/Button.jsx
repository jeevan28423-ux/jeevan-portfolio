function Button({ text = "Let's Talk", onClick, href, type = 'button', className = '' }) {
  const letters = text.split('');

  const buttonClass = [
    'btn-53',
    'group',
    'relative',
    'inline-grid',
    'place-items-center',
    'overflow-hidden',
    'cursor-pointer',
    'rounded-[999px]',
    'border',
    'border-foreground',
    'bg-foreground',
    'px-[30px]',
    'py-[14px]',
    'font-[inherit]',
    'text-[13px]',
    'font-bold',
    'tracking-[0.5px]',
    'text-background',
    'uppercase',
    'no-underline',
    '[-webkit-tap-highlight-color:transparent]',
    'disabled:cursor-not-allowed',
    'disabled:opacity-60',
    'focus-visible:outline-2',
    'focus-visible:outline-solid',
    'focus-visible:outline-offset-4',
    'focus-visible:outline-accent',
    className,
  ].join(' ');

  const letterClass =
    'inline-block opacity-0 [transition:transform_0.25s_cubic-bezier(0.87,0,0.13,1),opacity_0.25s_ease] btn-hover:translate-y-0 btn-hover:opacity-100 btn-hover:[transition-delay:var(--letter-delay)] motion-reduce:transition-none!';

  const content = (
    <>
      <span className="original absolute inset-0 grid place-content-center bg-foreground text-background transition-transform duration-300 ease-[cubic-bezier(0.87,0,0.13,1)] btn-hover:translate-y-full motion-reduce:transition-none!">
        {text}
      </span>

      <span className="letters inline-flex text-background" aria-hidden="true">
        {letters.map((letter, index) => (
          <span
            key={index}
            style={{ '--letter-delay': `${index * 0.05}s` }}
            className={`${letterClass} ${
              index % 2 === 1 ? 'translate-y-[15px]' : '-translate-y-[15px]'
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
      <a href={href} className={buttonClass}>
        {content}
      </a>
    );
  }

  return (
    <button type={type} onClick={onClick} className={buttonClass}>
      {content}
    </button>
  );
}

export default Button;