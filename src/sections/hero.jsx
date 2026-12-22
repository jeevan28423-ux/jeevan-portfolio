import {
  motion,
  useMotionValue,
  useSpring,
  useReducedMotion
} from 'motion/react';


import SwapTextCard from '../components/SwapTextCard';
import Button from '../components/Button';
import heroImage from '../assets/hero.png';


const INHERIT = '[font:inherit] [color:inherit] [letter-spacing:inherit]';


function Words({ text, variants }) {
  const words = text.split(' ');


  return words.map((word, index) => (
    <b key={`${word}-${index}`} className={`inline ${INHERIT}`}>
      <b
        className={`mr-[-0.06em] mb-[-0.14em] inline-block overflow-hidden pr-[0.06em] pb-[0.14em] align-top ${INHERIT}`}
      >
        <motion.b
          className={`inline-block will-change-transform ${INHERIT}`}
          variants={variants}
        >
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


  const curtainEase = [0.22, 1, 0.36, 1];


  return (
    <section
      id="home"
      className="grid min-h-[650px] grid-cols-[1.1fr_0.9fr] items-center gap-[60px] px-[8%] py-[90px] max-[768px]:min-h-0 max-[768px]:grid-cols-1 max-[768px]:gap-[45px] max-[768px]:px-[7%] max-[768px]:pt-[130px] max-[768px]:pb-[65px]"
    >
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6 }}
      >
        <p className="mb-[25px] text-xs font-semibold tracking-[2px] text-accent">
          BCA STUDENT · ASPIRING DEVELOPER
        </p>


        <motion.h1
          className="text-[length:clamp(42px,5vw,68px)] leading-[1.08] font-bold tracking-[-3px] max-[768px]:text-[length:clamp(38px,9vw,48px)] max-[768px]:tracking-[-2px]"
          variants={headingVariants}
          initial="hidden"
          animate="show"
        >
          <Words text="Building ideas" variants={wordVariants} />
          <br />
          <Words text="into" variants={wordVariants} />{' '}
          <span className="text-accent">
            <Words text="digital experiences." variants={wordVariants} />
          </span>
        </motion.h1>


        <p className="mt-[25px] max-w-[430px] text-[16px] leading-[1.8] text-muted">
          I'm Jeevan, a computer applications student
          exploring web development and building
          projects one step at a time.
        </p>


        <div className="mt-[28px] max-w-[420px] max-[768px]:max-w-full">
          <SwapTextCard
            compact
            initialText="Curious by nature."
            finalText="Exploring technologies, experimenting with code and turning ideas into useful digital experiences."
          />
        </div>


        <div className="mt-8 flex items-center gap-[15px] max-[480px]:flex-wrap">
          <Button
            text="Explore My Work"
            href="#projects"
            className="hover:border-accent hover:bg-accent"
          />


          <a
            href="#contact"
            className="rounded-[30px] border border-border px-[22px] py-[14px] text-[13px] transition-colors duration-[250ms] hover:border-foreground active:border-foreground motion-reduce:transition-none"
          >
            Get in touch
          </a>
        </div>
      </motion.div>


      <div
        className="relative isolate w-full max-w-[440px] justify-self-end overflow-visible max-[768px]:max-w-[420px] max-[768px]:justify-self-center"
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
      >
        <motion.div
          className="pointer-events-none absolute inset-0 z-[-1] border border-accent"
          style={{ x: frameX, y: frameY }}
          initial={reduceMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 1.1 }}
        />


        <motion.img
          className="relative z-[1] h-[520px] w-full rounded-[3px] object-cover object-[center_35%] will-change-[clip-path,transform] max-[768px]:h-[450px] max-[480px]:h-[390px]"
          src={heroImage}
          alt="Jeevan"
          style={{ x: imageX, y: imageY }}
          initial={
            reduceMotion
              ? false
              : { clipPath: 'inset(100% 0% 0% 0%)', scale: 1.15 }
          }
          animate={{ clipPath: 'inset(0% 0% 0% 0%)', scale: 1 }}
          transition={{
            clipPath: { duration: 1.1, delay: 0.3, ease: curtainEase },
            scale: { duration: 1.5, delay: 0.3, ease: curtainEase }
          }}
        />
      </div>
    </section>
  );
}


export default Hero;