import { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';

const appear = (delay, duration) => ({
  idle: { opacity: 0, y: 5, transition: { duration: 0 } },
  play: {
    opacity: 1,
    y: 0,
    transition: { duration, delay, ease: 'easeOut' },
  },
  show: { opacity: 1, y: 0, transition: { duration: 0 } },
});

const typing = (chars, delay) => ({
  idle: { width: '0ch', transition: { duration: 0 } },
  play: {
    width: `${chars}ch`,
    transition: {
      duration: chars * 0.07,
      delay,
      ease: (p) => Math.floor(p * chars) / chars,
    },
  },
  show: { width: `${chars}ch`, transition: { duration: 0 } },
});

const NAME_V = appear(1.2, 0.5);
const SECOND_CMD_V = appear(1.7, 0.2);
const SUCCESS_V = appear(3.3, 0.5);
const THIRD_CMD_V = appear(4.1, 0.2);
const STATUS_V = appear(4.9, 0.5);

const TYPE_1 = typing(6, 0.5);
const TYPE_2 = typing(18, 1.8);
const TYPE_3 = typing(6, 4.2);

const TYPING_CLASS = 'inline-block overflow-hidden whitespace-nowrap';

function Terminal() {
  const windowRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const element = windowRef.current;

    if (!element) return;

    if (!('IntersectionObserver' in window)) {
      setIsPlaying(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.intersectionRatio >= 0.4) {
          setIsPlaying(true);
        } else if (!entry.isIntersecting) {
          setIsPlaying(false);
        }
      },
      { threshold: [0, 0.4] }
    );

    observer.observe(element);

    return () => observer.disconnect();
  }, []);

  const state = reduceMotion ? 'show' : isPlaying ? 'play' : 'idle';

  return (
    <div
      ref={windowRef}
      className="terminal-window min-h-[390px] w-full max-w-[520px] overflow-hidden rounded-2xl border border-border bg-card font-[family-name:Courier_New,monospace] text-foreground shadow-[0_20px_50px_rgba(0,0,0,0.12)] transition-[background-color,color] duration-300 max-[600px]:min-h-[350px]"
    >
      <div className="flex h-12 items-center justify-between border-b border-border bg-surface px-[18px]">
        <div className="flex gap-[7px]">
          <span className="h-[10px] w-[10px] rounded-full bg-[#ff5f57]" />
          <span className="h-[10px] w-[10px] rounded-full bg-[#febc2e]" />
          <span className="h-[10px] w-[10px] rounded-full bg-[#28c840]" />
        </div>

        <span className="text-xs text-muted">jeevan@developer: ~</span>
      </div>

      <div className="px-[22px] py-[25px] text-[13px] leading-[1.8] max-[600px]:px-[15px] max-[600px]:py-5 max-[600px]:text-[11px]">
        <p className="mb-[10px] flex gap-[10px] font-semibold">
          <span className="text-accent">&gt;</span>
          <motion.span
            className={TYPING_CLASS}
            variants={TYPE_1}
            initial="idle"
            animate={state}
          >
            whoami
          </motion.span>
        </p>

        <motion.p
          className="mb-6 ml-5 text-foreground"
          variants={NAME_V}
          initial="idle"
          animate={state}
        >
          Jeevan A. — Full Stack Developer
        </motion.p>

        <motion.p
          className="mb-[10px] flex gap-[10px] font-semibold"
          variants={SECOND_CMD_V}
          initial="idle"
          animate={state}
        >
          <span className="text-accent">&gt;</span>
          <motion.span
            className={TYPING_CLASS}
            variants={TYPE_2}
            initial="idle"
            animate={state}
          >
            currently_learning
          </motion.span>
        </motion.p>

        <motion.div
          className="mb-6 ml-5 text-[#36b978]"
          variants={SUCCESS_V}
          initial="idle"
          animate={state}
        >
          <p className="my-[3px]">✔ React.js</p>
          <p className="my-[3px]">✔ Node.js</p>
          <p className="my-[3px]">✔ Express.js</p>
          <p className="my-[3px]">✔ MongoDB</p>
        </motion.div>

        <motion.p
          className="mb-[10px] flex gap-[10px] font-semibold"
          variants={THIRD_CMD_V}
          initial="idle"
          animate={state}
        >
          <span className="text-accent">&gt;</span>
          <motion.span
            className={TYPING_CLASS}
            variants={TYPE_3}
            initial="idle"
            animate={state}
          >
            status
          </motion.span>
        </motion.p>

        <motion.div
          className="ml-5 text-muted"
          variants={STATUS_V}
          initial="idle"
          animate={state}
        >
          <p className="my-[3px]">Building projects...</p>
          <p className="my-[3px]">Learning every day...</p>
          <p className="my-[3px]">Turning ideas into reality.</p>
        </motion.div>

        <motion.span
          className="ml-5 inline-block h-[15px] w-[7px] bg-accent align-middle"
          animate={reduceMotion ? { opacity: 1 } : { opacity: [1, 1, 0, 0] }}
          transition={
            reduceMotion
              ? { duration: 0 }
              : { duration: 0.8, repeat: Infinity, ease: 'linear', times: [0, 0.5, 0.5, 1] }
          }
        />
      </div>
    </div>
  );
}

export default Terminal;