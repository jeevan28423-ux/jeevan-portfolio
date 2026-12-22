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
        initial={reduceMotion ? false : { opacity: 0, y: 24 }}
        whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      >
        <figure className="group relative mx-auto flex min-h-[clamp(340px,38vw,480px)] w-full max-w-[920px] flex-col items-center overflow-hidden rounded-2xl border border-border bg-[#121417] px-[clamp(20px,5vw,64px)] pb-[clamp(14px,2vw,22px)] pt-[clamp(28px,5vw,56px)] text-center transition-colors duration-300 hover:border-muted active:border-muted max-[600px]:min-h-[400px] motion-reduce:transition-none">
          {quote.src && (
            <>
              <img
                src={quote.src}
                alt=""
                loading="lazy"
                decoding="async"
                draggable="false"
                className="absolute inset-0 h-full w-full select-none object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105 group-active:scale-105 motion-reduce:transition-none motion-reduce:group-hover:scale-100 motion-reduce:group-active:scale-100"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-black/60 transition-colors duration-500 group-hover:bg-black/45 group-active:bg-black/45 motion-reduce:transition-none"
              />
            </>
          )}


          <blockquote className="relative z-10 flex w-full flex-1 items-end justify-center">
            <p className="text-[length:clamp(20px,2.8vw,36px)] font-bold italic leading-[1.35] tracking-[-0.5px] text-white">
              &ldquo;{quote.text}&rdquo;
            </p>
          </blockquote>


          <figcaption className="relative z-10 mt-3 self-end text-right text-[length:clamp(14px,1.4vw,18px)] font-semibold uppercase tracking-[1.5px] text-accent">
            &mdash; {quote.character}
          </figcaption>
        </figure>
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