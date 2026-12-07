import { motion, useReducedMotion } from 'motion/react';

const LANES = 40;

function randomValue(n) {
  const x = Math.sin(n * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x);
}

function lerp(min, max, value) {
  return min + (max - min) * value;
}

function Beam({ index }) {
  const fast = randomValue(index + 91) < 0.3;

  const duration = fast
    ? lerp(2, 4, randomValue(index))
    : lerp(6, 12, randomValue(index));

  const delay = lerp(0, 9, randomValue(index + 13));
  const length = Math.round(lerp(25, 65, randomValue(index + 29)));
  const opacity = lerp(0.2, 0.65, randomValue(index + 71));

  const loop = {
    duration,
    delay,
    ease: 'easeInOut',
    repeat: Infinity,
  };

  return (
    <motion.div
      className="absolute top-0 left-1/2 h-full w-[5px]"
      style={{ x: '-50%' }}
      initial={{ y: '-20%', opacity: 0 }}
      animate={{ y: ['-20%', '300%'], opacity: [0, opacity, opacity, 0] }}
      transition={{
        y: loop,
        opacity: { ...loop, times: [0, 0.12, 0.88, 1] },
      }}
    >
      <div
        className="w-full [clip-path:polygon(50%_0,65%_100%,35%_100%)] bg-[image:linear-gradient(to_bottom,rgba(199,107,59,0.05),rgba(199,107,59,0.65),rgba(199,107,59,0.05))]"
        style={{ height: `${length}px` }}
      />
    </motion.div>
  );
}

function Background() {
  const reduceMotion = useReducedMotion();

  return (
    <div
      className="pointer-events-none fixed inset-0 z-0 flex justify-center overflow-hidden"
      aria-hidden="true"
    >
      <div className="absolute top-[40%] h-[60%] w-full bg-[image:radial-gradient(ellipse_at_center,rgba(199,107,59,0.055),transparent_70%)]" />

      {Array.from({ length: LANES }, (_, i) => (
        <div
          className="relative h-full w-px flex-[0_0_40px] rotate-[12deg] bg-[rgba(199,107,59,0.045)]"
          key={i}
        >
          {!reduceMotion && randomValue(i + 7) < 0.3 && <Beam index={i + 1} />}
        </div>
      ))}
    </div>
  );
}

export default Background;