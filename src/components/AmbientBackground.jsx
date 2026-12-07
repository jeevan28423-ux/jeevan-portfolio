import { motion, useReducedMotion } from 'motion/react';

const glowClasses =
  'absolute size-[800px] rounded-full opacity-[0.15] dark:opacity-[0.13] bg-[image:radial-gradient(circle_closest-side,var(--glow)_0%,color-mix(in_srgb,var(--glow)_55%,transparent)_35%,color-mix(in_srgb,var(--glow)_18%,transparent)_65%,transparent_100%)]';

function Glow({ className, move, duration, reduceMotion }) {
  return (
    <motion.div
      className={`${glowClasses} ${className}`}
      animate={reduceMotion ? undefined : move}
      transition={{
        duration,
        ease: 'easeInOut',
        repeat: Infinity,
        repeatType: 'reverse',
      }}
    />
  );
}

function AmbientBackground() {
  const reduceMotion = useReducedMotion();

  return (
    <div
      className="pointer-events-none fixed inset-0 z-[-1] overflow-hidden"
      aria-hidden="true"
    >
      <Glow
        className="top-[-340px] left-[-310px] [--glow:var(--accent)]"
        move={{ x: 100, y: 120 }}
        duration={22}
        reduceMotion={reduceMotion}
      />

      <Glow
        className="top-[calc(35%_-_160px)] right-[-360px] [--glow:var(--accent)]"
        move={{ x: -120, y: 100 }}
        duration={26}
        reduceMotion={reduceMotion}
      />

      <Glow
        className="bottom-[-360px] left-[calc(30%_-_160px)] [--glow:var(--accent)]"
        move={{ x: 100, y: -100 }}
        duration={30}
        reduceMotion={reduceMotion}
      />
    </div>
  );
}

export default AmbientBackground;