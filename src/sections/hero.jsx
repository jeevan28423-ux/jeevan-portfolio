import {
  motion,
  useMotionValue,
  useSpring,
  useReducedMotion
} from 'motion/react';

import SwapTextCard from '../components/SwapTextCard';
import Button from '../components/Button';
import heroImage from '../assets/hero.png';

import '../styles/hero.css';

/* Turns a sentence into separate animated words.
   Wrappers are <b> (not <span>) so they never pick up
   any ".hero h1 span" colour rule from hero.css. */
function Words({ text, variants }) {
  const words = text.split(' ');

  return words.map((word, index) => (
    <b key={`${word}-${index}`} className="hero-word-group">
      <b className="hero-word-mask">
        <motion.b className="hero-word" variants={variants}>
          {word}
        </motion.b>
      </b>
      {index < words.length - 1 ? ' ' : null}
    </b>
  ));
}

function Hero() {
  const reduceMotion = useReducedMotion();

  const frameX = useSpring(useMotionValue(0), {
    stiffness: 100,
    damping: 20
  });

  const frameY = useSpring(useMotionValue(0), {
    stiffness: 100,
    damping: 20
  });

  const imageX = useSpring(useMotionValue(0), {
    stiffness: 100,
    damping: 20
  });

  const imageY = useSpring(useMotionValue(0), {
    stiffness: 100,
    damping: 20
  });

  const handleMouseMove = (event) => {
    const rect = event.currentTarget.getBoundingClientRect();

    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;

    frameX.set(x * 14);
    frameY.set(y * 14);

    imageX.set(x * -5);
    imageY.set(y * -5);
  };

  const handleMouseLeave = () => {
    frameX.set(0);
    frameY.set(0);
    imageX.set(0);
    imageY.set(0);
  };

  /* Heading animation: words appear one after another */
  const headingVariants = {
    hidden: {},
    show: {
      transition: {
        staggerChildren: reduceMotion ? 0 : 0.09,
        delayChildren: 0.2
      }
    }
  };

  const wordVariants = reduceMotion
    ? {
        hidden: { opacity: 0 },
        show: { opacity: 1, transition: { duration: 0.3 } }
      }
    : {
        hidden: { y: '110%' },
        show: {
          y: '0%',
          transition: {
            duration: 0.8,
            ease: [0.22, 1, 0.36, 1]
          }
        }
      };

  return (
    <section className="hero" id="home">
      <motion.div
        className="hero-content"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6 }}
      >
        <p className="hero-label">
          BCA STUDENT · ASPIRING DEVELOPER
        </p>

        <motion.h1
          variants={headingVariants}
          initial="hidden"
          animate="show"
        >
          <Words text="Building ideas" variants={wordVariants} />
          <br />
          <Words text="into" variants={wordVariants} />{' '}
          <span>
            <Words text="digital experiences." variants={wordVariants} />
          </span>
        </motion.h1>

        <p className="hero-description">
          I'm Jeevan, a computer applications student
          exploring web development and building
          projects one step at a time.
        </p>

        <div className="hero-swap-card">
          <SwapTextCard
            initialText="Curious by nature."
            finalText="Exploring technologies, experimenting with code and turning ideas into useful digital experiences."
          />
        </div>

        <div className="hero-buttons">
          <Button
            text="Explore My Work"
            href="#projects"
            className="hero-primary"
          />

          <a href="#contact" className="hero-secondary">
            Get in touch
          </a>
        </div>
      </motion.div>

      <motion.div
        className="hero-image"
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.2, delay: 0.2 }}
      >
        <motion.div
          className="hero-image-frame"
          style={{ x: frameX, y: frameY }}
        />

        <motion.img
          src={heroImage}
          alt="Jeevan"
          style={{ x: imageX, y: imageY }}
          initial={{ scale: 1.05 }}
          animate={{ scale: 1 }}
          transition={{ duration: 1.5, ease: 'easeOut' }}
        />
      </motion.div>
    </section>
  );
}

export default Hero;