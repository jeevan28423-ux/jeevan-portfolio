import { motion, useReducedMotion } from 'motion/react';
import projects from '../data/projects';
import Button from '../components/Button';


const images = import.meta.glob('../assets/projects/*.{webp,png,jpg,jpeg,avif}', {
  eager: true,
  import: 'default',
});


function findImage(name) {
  const match = Object.keys(images).find((path) => {
    const file = path.split('/').pop().replace(/\.[^.]+$/, '');
    return file.toLowerCase() === name.toLowerCase();
  });

  return match ? images[match] : null;
}


function Projects() {
  const reduceMotion = useReducedMotion();


  return (
    <section
      className="border-t border-border px-[8%] py-[120px] max-[768px]:px-[7%] max-[768px]:py-20 max-[480px]:px-[6%] max-[480px]:py-[65px]"
      id="projects"
    >
      <div className="mb-[65px] max-[768px]:mb-[45px]">
        <p className="mb-[25px] font-mono text-xs font-semibold tracking-[2px] text-accent">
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


      <div className="grid grid-cols-2 gap-5 max-[900px]:grid-cols-1">
        {projects.map((project, index) => {
          const image = project.image ? findImage(project.image) : null;
          const hasLinks = project.github || project.live;

          return (
            <motion.article
              className="group flex h-full flex-col rounded-lg border border-border bg-card p-8 text-foreground transition-colors duration-300 hover:border-muted active:border-muted max-[768px]:p-[25px] motion-reduce:transition-none"
              key={project.number}
              initial={reduceMotion ? false : { opacity: 0, y: 24 }}
              whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              {image && (
                <div className="mb-6 aspect-[16/10] w-full overflow-hidden rounded-md border border-border bg-surface">
                  <img
                    className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03] group-active:scale-[1.03] motion-reduce:transition-none"
                    src={image}
                    alt={`${project.title} screenshot`}
                    width="1200"
                    height="750"
                    loading="lazy"
                  />
                </div>
              )}


              <div className="flex items-center justify-between gap-[15px] border-b border-border pb-4 font-mono text-[11px] tracking-[1px] uppercase">
                <span className="text-accent">
                  {project.number} / {String(projects.length).padStart(2, '0')}
                </span>


                <span className="text-muted">{project.category}</span>
              </div>


              <h3 className="mt-8 text-[27px] font-bold tracking-[-0.8px] text-foreground max-[480px]:mt-6 max-[480px]:text-[23px]">
                {project.title}
              </h3>


              <p className="mt-[15px] text-sm leading-[1.8] text-muted">
                {project.description}
              </p>


              <div className="mt-[25px] flex flex-wrap gap-2">
                {project.technologies.map((tech) => (
                  <span
                    className="rounded-[4px] border border-border px-[10px] py-[5px] font-mono text-[11px] text-muted"
                    key={tech}
                  >
                    {tech}
                  </span>
                ))}
              </div>


              {hasLinks && (
                <div className="mt-auto flex flex-wrap items-center gap-3 pt-[30px]">
                  {project.live && (
                    <Button text="Live" href={project.live} />
                  )}


                  {project.github && (
                    <Button text="GitHub" href={project.github} variant="outline" />
                  )}
                </div>
              )}
            </motion.article>
          );
        })}
      </div>
    </section>
  );
}


export default Projects;