import { useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import animeQuotes from '../data/animeQuotes';

const NAVIGATE_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Work', href: '#projects' },
  { label: 'Contact', href: '#contact' },
];

const labelClass = 'mb-[22px] text-xs font-semibold tracking-[2px] text-accent';
const focusClass =
  'focus-visible:rounded-md focus-visible:outline-2 focus-visible:outline-solid focus-visible:outline-accent focus-visible:outline-offset-[3px]';

function getRandomQuote() {
  return animeQuotes[Math.floor(Math.random() * animeQuotes.length)];
}

function Footer() {
  const reduceMotion = useReducedMotion();
  const [quote] = useState(getRandomQuote);

  return (
    <footer className="relative overflow-hidden border-t border-border bg-surface px-[8%] pt-[90px] text-foreground max-[900px]:pt-[75px] max-[600px]:px-[7%] max-[600px]:pt-[65px]">
      <motion.div
        className="grid grid-cols-[1.6fr_0.7fr] items-start gap-[60px] max-[900px]:gap-10 max-[600px]:grid-cols-1 max-[600px]:gap-[42px]"
        initial={reduceMotion ? false : { opacity: 0, y: 24 }}
        whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      >
        <figure>
          <p className={labelClass}>ANIME THOUGHT</p>

          <blockquote>
            <p className="max-w-[640px] text-[length:clamp(22px,2.6vw,32px)] font-bold leading-[1.3] tracking-[-0.8px] text-foreground max-[600px]:tracking-[-0.5px]">
              &ldquo;{quote.text}&rdquo;
            </p>
          </blockquote>

          <figcaption className="mt-6 text-sm">
            <span className="font-semibold text-accent">{quote.character}</span>
            <span className="text-muted"> &middot; {quote.anime}</span>
          </figcaption>
        </figure>

        <nav aria-label="Footer navigation">
          <p className={labelClass}>NAVIGATE</p>

          <ul className="flex list-none flex-col gap-[6px] p-0 max-[600px]:grid max-[600px]:grid-cols-2 max-[600px]:gap-x-5 max-[600px]:gap-y-[6px]">
            {NAVIGATE_LINKS.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  className={`inline-flex items-center py-[6px] text-[15px] font-medium text-muted [-webkit-tap-highlight-color:transparent] transition-[color,transform] duration-[250ms] ease-out hover:translate-x-1 hover:text-foreground active:translate-x-1 active:text-foreground motion-reduce:transition-none ${focusClass}`}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </motion.div>

      <div
        aria-hidden="true"
        className="mt-20 select-none whitespace-nowrap pb-[10px] text-center text-[length:clamp(50px,17vw,230px)] font-extrabold leading-[0.85] tracking-[-0.06em] text-[color:color-mix(in_srgb,var(--foreground)_7%,transparent)] pointer-events-none max-[600px]:mt-[55px]"
      >
        Jeevan
        <span className="text-[color:color-mix(in_srgb,var(--accent)_22%,transparent)]">.A</span>
      </div>

      <div className="flex items-center justify-between gap-5 border-t border-border pb-[26px] pt-[22px] text-xs text-muted max-[600px]:flex-col max-[600px]:items-start max-[600px]:gap-[10px]">
        <p>© {new Date().getFullYear()} Jeevan.A</p>
        <p>Designed &amp; built by Jeevan with React &amp; Motion</p>
      </div>
    </footer>
  );
}

export default Footer;