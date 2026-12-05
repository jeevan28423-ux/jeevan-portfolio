import { motion, useReducedMotion } from 'motion/react';

const EMAIL = 'jeevan28423@gmail.com';

const NAVIGATE_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Work', href: '#projects' },
  { label: 'Contact', href: '#contact' },
];

const labelClass = 'mb-[22px] text-xs font-semibold tracking-[2px] text-accent';
const focusClass =
  'focus-visible:rounded-md focus-visible:outline-2 focus-visible:outline-solid focus-visible:outline-accent focus-visible:outline-offset-[3px]';

function Footer() {
  const reduceMotion = useReducedMotion();

  return (
    <footer className="relative overflow-hidden border-t border-border bg-surface px-[8%] pt-[90px] text-foreground max-[900px]:pt-[75px] max-[600px]:px-[7%] max-[600px]:pt-[65px]">
      <motion.div
        className="grid grid-cols-[1.6fr_0.7fr] items-start gap-[60px] max-[900px]:gap-10 max-[600px]:grid-cols-1 max-[600px]:gap-[42px]"
        initial={reduceMotion ? false : { opacity: 0, y: 24 }}
        whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      >
        <div>
          <p className={labelClass}>GET IN TOUCH</p>

          <h2 className="mb-[30px] text-[length:clamp(34px,4.4vw,54px)] font-bold leading-[1.12] tracking-[-2px] text-foreground max-[600px]:tracking-[-1.5px]">
            Have a project
            <br />
            <span className="text-muted">in mind?</span>
          </h2>

          <a
            href={`mailto:${EMAIL}`}
            className={`group inline-flex max-w-full items-center gap-[10px] rounded-full border border-border bg-card px-5 py-[13px] text-sm font-semibold text-foreground [overflow-wrap:anywhere] [-webkit-tap-highlight-color:transparent] transition-[color_0.25s_ease,border-color_0.25s_ease,transform_0.2s_ease] hover:border-accent hover:text-accent active:scale-[0.97] motion-reduce:transition-none ${focusClass}`}
          >
            {EMAIL}
            <span
              aria-hidden="true"
              className="text-accent transition-transform duration-[250ms] ease-out group-hover:translate-x-[2px] group-hover:-translate-y-[2px] motion-reduce:transition-none"
            >
              ↗
            </span>
          </a>
        </div>

        <nav aria-label="Footer navigation">
          <p className={labelClass}>NAVIGATE</p>

          <ul className="flex list-none flex-col gap-[6px] p-0 max-[600px]:grid max-[600px]:grid-cols-2 max-[600px]:gap-x-5 max-[600px]:gap-y-[6px]">
            {NAVIGATE_LINKS.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  className={`inline-flex items-center py-[6px] text-[15px] font-medium text-muted [-webkit-tap-highlight-color:transparent] transition-[color,transform] duration-[250ms] ease-out hover:translate-x-1 hover:text-foreground active:text-accent motion-reduce:transition-none ${focusClass}`}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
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