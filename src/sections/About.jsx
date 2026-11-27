import { motion } from 'motion/react';
import Terminal from '../components/Terminal';

const paragraphClass =
  'mb-[22px] text-[17px] leading-[1.9] text-muted max-[768px]:text-[15px]';

function About() {
  return (
    <section
      className="border-t border-border px-[8%] py-[120px] max-[768px]:px-[7%] max-[768px]:py-20 max-[480px]:px-[6%] max-[480px]:py-[65px]"
      id="about"
    >
      <motion.div
        className="w-full"
        initial={{ opacity: 0, y: 25 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
      >
        <p className="mb-[25px] text-xs font-semibold tracking-[2px] text-accent max-[480px]:mb-[18px]">
          A LITTLE ABOUT ME
        </p>

        <h2 className="text-[length:clamp(38px,5vw,62px)] leading-[1.15] font-bold tracking-[-2.5px] text-foreground max-[768px]:text-[length:clamp(36px,9vw,48px)] max-[768px]:tracking-[-1.5px] max-[480px]:text-[35px]">
          Curious by nature.
          <br />
          <span className="text-muted">Driven by creation.</span>
        </h2>
      </motion.div>

      <div className="mt-[65px] grid w-full grid-cols-[0.9fr_1.1fr] items-start gap-x-[65px] max-[900px]:mt-[45px] max-[900px]:grid-cols-1 max-[900px]:gap-y-10 max-[768px]:mt-[35px] max-[768px]:gap-y-[35px]">
        <motion.div
          className="w-full min-w-0 [&_.terminal-window]:m-0 [&_.terminal-window]:w-full [&_.terminal-window]:max-w-[520px]"
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <Terminal />
        </motion.div>

        <div className="w-full max-w-[620px] min-w-0 self-start max-[900px]:max-w-full">
          <motion.p
            className={paragraphClass}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            I'm Jeevan, a BCA student with an interest in
            web development and technology.
          </motion.p>

          <motion.p
            className={paragraphClass}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.15 }}
          >
            I enjoy turning ideas into working digital
            experiences, exploring new technologies and
            improving my skills through hands-on projects.
          </motion.p>

          <motion.p
            className={paragraphClass}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.3 }}
          >
            My focus is on learning, experimenting and
            building things that solve real problems.
          </motion.p>

          <motion.div
            className="mt-[35px] flex items-center gap-3 border-t border-border pt-[22px] max-[768px]:mt-[25px]"
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.4 }}
          >
            <span className="size-2 shrink-0 rounded-full bg-accent"></span>
            <p className="text-[13px] text-foreground">
              Currently focused on learning and building with React.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

export default About;