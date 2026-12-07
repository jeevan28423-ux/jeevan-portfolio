import { motion, useReducedMotion } from 'motion/react';
import projects from '../data/projects';
import Button from '../components/Button';

const BEAM_CLASS =
  'pointer-events-none absolute inset-[-50%] -z-10 bg-[conic-gradient(from_0deg,transparent_0deg,transparent_290deg,var(--accent)_325deg,#ffffff_345deg,transparent_360deg)]';

function Projects() {
  const reduceMotion = useReducedMotion();

  return (
    <section
      className="border-t border-border px-[8%] py-[120px] max-[768px]:px-[7%] max-[768px]:py-20 max-[480px]:px-[6%] max-[480px]:py-[65px]"
      id="projects"
    >
      <div className="mb-[65px] max-[768px]:mb-[45px]">
        <p className="mb-[25px] text-xs font-semibold tracking-[2px] text-accent">
          SELECTED WORK
        </p>

        <h2 className="text-[clamp(38px,5vw,62px)] leading-[1.15] font-bold tracking-[-2.5px] text-foreground max-[768px]:text-[clamp(36px,9vw,48px)] max-[768px]:tracking-[-1.5px] max-[480px]:text-[35px]">
          Things I've
          <br />
          <span className="text-muted">been building.</span>
        </h2>

        <p className="mt-[22px] max-w-[430px] text-base leading-[1.8] text-muted">
          A selection of projects I've worked on while
          exploring web development.
        </p>
      </div>

      <div className="grid grid-cols-2 gap-[25px] max-[900px]:grid-cols-1">
        {projects.map((project, index) => (
          <motion.div
            className="relative isolate overflow-hidden rounded-[17px] bg-border p-px"
            key={project.number}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: index * 0.15 }}
          >
            <motion.div
              className={BEAM_CLASS}
              animate={reduceMotion ? undefined : { rotate: 360 }}
              transition={{ duration: 8, ease: 'linear', repeat: Infinity }}
            />

            <article className="relative h-full w-full rounded-2xl bg-card p-8 text-foreground max-[768px]:p-[25px]">
              <div className="flex items-center justify-between gap-[15px] text-[11px] tracking-[1px] text-muted uppercase">
                <span>
                  {project.number} / {String(projects.length).padStart(2, '0')}
                </span>

                <span>{project.category}</span>
              </div>

              <h3 className="mt-10 text-[27px] font-bold tracking-[-0.8px] text-foreground max-[480px]:mt-[30px] max-[480px]:text-[23px]">
                {project.title}
              </h3>

              <p className="mt-[15px] text-sm leading-[1.8] text-muted">
                {project.description}
              </p>

              <div className="mt-[25px] flex flex-wrap gap-[10px]">
                {project.technologies.map((tech) => (
                  <span
                    className="rounded-[20px] border border-border px-3 py-[7px] text-[11px] text-muted"
                    key={tech}
                  >
                    {tech}
                  </span>
                ))}
              </div>

              {project.link && (
                <div className="mt-[30px] flex items-center">
                  <Button
                    text="View Project"
                    href={project.link}
                    className="px-[22px]! py-[11px]! text-[11px]!"
                  />
                </div>
              )}
            </article>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

export default Projects;