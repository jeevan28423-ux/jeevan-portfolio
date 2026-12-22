import { motion } from 'motion/react';
import skills from '../data/skills';

import htmlLogo from '../assets/skills/HTML.png';
import cssLogo from '../assets/skills/CSS.png';
import javascriptLogo from '../assets/skills/js.webp';
import reactLogo from '../assets/skills/react.png';
import nodeLogo from '../assets/skills/nodejs.png';
import gitLogo from '../assets/skills/git.png';
import githubLogo from '../assets/skills/github.png';
import vscodeLogo from '../assets/skills/vscode.png';

const logoMap = {
  HTML: htmlLogo,
  CSS: cssLogo,
  JavaScript: javascriptLogo,
  React: reactLogo,
  Node: nodeLogo,
  'Node.js': nodeLogo,
  Git: gitLogo,
  GitHub: githubLogo,
  'VS Code': vscodeLogo,
};

const ITEM_CLASS =
  'flex max-w-full items-center overflow-hidden rounded-xl border border-border bg-card transition-[transform,border-color] duration-300 motion-safe:hover:-translate-y-[5px] motion-safe:hover:border-muted motion-safe:active:-translate-y-[5px] motion-reduce:transition-none';

const CONTENT_BASE = 'flex min-w-0 items-center bg-card';

const CONTENT_TEXT = `${CONTENT_BASE} h-full w-full gap-[10px] px-4 py-3`;

const CONTENT_LOGO = `${CONTENT_BASE} h-[62px] w-[62px] justify-center p-3 max-[600px]:h-[54px] max-[600px]:w-[54px]`;

function Skills() {
  return (
    <section
      className="border-t border-border px-[8%] py-[110px] max-[600px]:px-[7%] max-[600px]:py-20"
      id="skills"
    >
      <div>
        <p className="mb-[22px] text-xs font-semibold tracking-[2px] text-accent">
          MY TOOLKIT
        </p>

        <h2 className="text-[clamp(38px,5vw,60px)] leading-[1.15] font-bold tracking-[-2px] text-foreground">
          Technologies I use to
          <br />
          <span className="text-muted">bring ideas to life.</span>
        </h2>
      </div>

      <div className="mt-[65px]">
        {skills.map((group, index) => (
          <motion.div
            className="grid grid-cols-[60px_200px_1fr] items-start gap-5 border-t border-border py-[30px] max-[900px]:grid-cols-[45px_150px_1fr] max-[600px]:grid-cols-[35px_1fr] max-[600px]:gap-3"
            key={group.category}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
          >
            <span className="font-mono text-xs tracking-[1px] text-accent">
              {String(index + 1).padStart(2, '0')}
            </span>

            <h3 className="text-[15px] font-semibold text-foreground">
              {group.category}
            </h3>

            <div className="flex flex-wrap gap-3 max-[600px]:col-start-2">
              {group.technologies.map((technology) => {
                const logo = logoMap[technology];

                return (
                  <div
                    className={`${ITEM_CLASS}${logo ? ' flex-none' : ''}`}
                    key={technology}
                    title={technology}
                  >
                    <div className={logo ? CONTENT_LOGO : CONTENT_TEXT}>
                      {logo ? (
                        <img
                          className="block h-full w-full object-contain"
                          src={logo}
                          alt={`${technology} logo`}
                        />
                      ) : (
                        <span className="font-mono text-[13px] text-foreground [overflow-wrap:anywhere]">
                          {technology}
                        </span>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

export default Skills;