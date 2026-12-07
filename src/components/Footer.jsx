import { useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import animeQuotes from '../data/animeQuotes';

const imageModules = import.meta.glob('../assets/anime/*.{webp,png,jpg,jpeg,avif}', {
  eager: true,
  import: 'default',
});

function findImage(name) {
  const path = Object.keys(imageModules).find((filePath) => {
    const fileName = filePath.split('/').pop().replace(/\.[^.]+$/, '').toLowerCase();
    return fileName === name;
  });
  return path ? imageModules[path] : null;
}

const quotesWithImages = animeQuotes
  .map((item) => ({ ...item, src: findImage(item.image) }))
  .filter((item) => item.src);

const quotePool = quotesWithImages.length
  ? quotesWithImages
  : animeQuotes.map((item) => ({ ...item, src: null }));

function getRandomQuote() {
  return quotePool[Math.floor(Math.random() * quotePool.length)];
}

function Footer() {
  const reduceMotion = useReducedMotion();
  const [quote] = useState(getRandomQuote);

  return (
    <footer className="relative overflow-hidden border-t border-border bg-surface px-[8%] pt-[90px] text-foreground max-[900px]:pt-[75px] max-[600px]:px-[7%] max-[600px]:pt-[65px]">
      <motion.div
        className={`grid items-center gap-[60px] max-[900px]:gap-10 max-[600px]:grid-cols-1 max-[600px]:gap-[36px] ${
          quote.src ? 'grid-cols-[1fr_auto]' : 'grid-cols-1'
        }`}
        initial={reduceMotion ? false : { opacity: 0, y: 24 }}
        whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      >
        <figure>
          <blockquote>
            <p className="max-w-[640px] text-[length:clamp(22px,2.6vw,32px)] font-bold italic leading-[1.3] tracking-[-0.8px] text-foreground max-[600px]:tracking-[-0.5px]">
              &ldquo;{quote.text}&rdquo;
            </p>
          </blockquote>

          <figcaption className="mt-6 text-base font-semibold uppercase tracking-[1.5px] text-accent max-[600px]:text-[15px]">
            &mdash; {quote.character}
          </figcaption>
        </figure>

        {quote.src && (
          <div className="h-[230px] w-[320px] justify-self-end overflow-hidden rounded-2xl border border-border bg-card max-[900px]:w-[280px] max-[600px]:h-[150px] max-[600px]:w-[220px] max-[600px]:justify-self-start">
            <img
              src={quote.src}
              alt={quote.character}
              loading="lazy"
              decoding="async"
              draggable="false"
              className="h-full w-full select-none object-cover object-top"
            />
          </div>
        )}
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