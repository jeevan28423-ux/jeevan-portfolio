import { motion, useReducedMotion } from 'motion/react';
import Button from '../components/Button';
import emailLogo from '../assets/skills/email.png';
import githubLogo from '../assets/skills/github.png';
import linkedinLogo from '../assets/skills/linkedin.png';
import instagramLogo from '../assets/skills/instagram.png';

const INSTAGRAM_URL = 'https://www.instagram.com/jeevan_a2/';

const CONTACT_LINKS = [
  {
    label: 'jeevan28423@gmail.com',
    href: 'mailto:jeevan28423@gmail.com',
    logo: emailLogo,
    external: false,
  },
  {
    label: 'GitHub',
    href: 'https://github.com/jeevan28423-ux',
    logo: githubLogo,
    external: true,
  },
  {
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/in/jeevan-a-06899a333',
    logo: linkedinLogo,
    external: true,
  },
  {
    label: 'Instagram',
    href: INSTAGRAM_URL,
    logo: instagramLogo,
    external: true,
  },
];

const LINK_CLASS =
  'group flex w-fit max-w-full items-center gap-[13px] text-sm text-foreground [overflow-wrap:anywhere] [-webkit-tap-highlight-color:transparent] transition-[color,translate,scale] duration-300 hover:translate-x-[5px] hover:text-accent active:scale-[0.97] active:text-accent focus-visible:rounded-[10px] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent motion-reduce:transition-none';

const ICON_CLASS =
  'grid h-9 w-9 shrink-0 place-items-center rounded-[10px] border border-border text-foreground transition-[color,border-color,background-color] duration-300 group-hover:border-accent group-hover:bg-surface group-hover:text-accent group-active:border-accent group-active:text-accent motion-reduce:transition-none';

const ARROW_CLASS =
  'text-[13px] text-muted transition-colors duration-300 group-hover:text-accent group-active:text-accent motion-reduce:transition-none';

const LABEL_CLASS = 'mb-2 block text-sm text-foreground';

const INPUT_CLASS =
  'w-full rounded-[9px] border border-border bg-background px-[15px] py-[14px] text-sm text-foreground outline-none transition-[border-color,box-shadow] duration-300 placeholder:text-muted placeholder:opacity-70 focus:border-accent focus:shadow-[0_0_0_3px_color-mix(in_srgb,var(--accent)_15%,transparent)]';

const BEAM_CLASS =
  'pointer-events-none absolute inset-[-50%] -z-20 bg-[conic-gradient(from_0deg,transparent_0deg,transparent_290deg,var(--accent)_325deg,#ffffff_345deg,transparent_360deg)]';

function Contact() {
  const reduceMotion = useReducedMotion();

  const handleSubmit = (e) => {
    e.preventDefault();

    const form = e.currentTarget;
    const data = new FormData(form);

    const name = data.get('name');
    const email = data.get('email');
    const subject = data.get('subject');
    const message = data.get('message');

    const body = `Name: ${name}\nEmail: ${email}\n\n${message}`;

    const mailto = `mailto:jeevan28423@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

    window.location.href = mailto;
  };

  return (
    <section
      className="border-t border-border px-[8%] py-[120px] max-[768px]:px-[7%] max-[768px]:py-20 max-[480px]:px-[6%] max-[480px]:py-[65px]"
      id="contact"
    >
      <motion.div
        className="mb-[70px] max-[768px]:mb-[45px]"
        initial={{ opacity: 0, y: 25 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
      >
        <p className="mb-[25px] text-xs font-semibold tracking-[2px] text-accent">
          GET IN TOUCH
        </p>

        <h2 className="text-[clamp(38px,5vw,62px)] leading-[1.15] font-bold tracking-[-2.5px] text-foreground max-[768px]:text-[clamp(36px,9vw,48px)] max-[768px]:tracking-[-1.5px] max-[480px]:text-[35px]">
          Let's create something
          <br />
          <span className="text-muted">meaningful together.</span>
        </h2>
      </motion.div>

      <div className="grid grid-cols-[0.85fr_1.15fr] items-start gap-20 max-[900px]:grid-cols-1 max-[900px]:gap-[45px]">
        <motion.div
          initial={{ opacity: 0, x: -25 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <h3 className="mb-[18px] text-[27px] font-bold text-foreground">
            Have an idea?
          </h3>

          <p className="mb-[35px] max-w-[420px] text-base leading-[1.9] text-muted max-[900px]:max-w-[600px]">
            I'm always interested in exploring new ideas,
            collaborating on projects and connecting with
            people who love building things.
          </p>

          <div className="flex flex-col gap-[18px]">
            {CONTACT_LINKS.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className={LINK_CLASS}
                {...(item.external && {
                  target: '_blank',
                  rel: 'noopener noreferrer',
                })}
              >
                <span className={ICON_CLASS}>
                  <img
                    className="h-5 w-5 object-contain"
                    src={item.logo}
                    alt=""
                  />
                </span>

                {item.label}

                {item.external && (
                  <span className={ARROW_CLASS}>↗</span>
                )}
              </a>
            ))}
          </div>

          <div className="mt-[45px] flex items-center gap-[10px] text-xs text-muted">
            <span className="h-2 w-2 rounded-full bg-[#36b978] shadow-[0_0_10px_#36b97880]" />
            Open to opportunities and collaborations
          </div>
        </motion.div>

        <motion.form
          className="relative isolate flex flex-col gap-[22px] overflow-hidden rounded-2xl border border-transparent bg-transparent p-[30px] max-[768px]:p-[22px]"
          onSubmit={handleSubmit}
          initial={{ opacity: 0, x: 25 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <motion.div
            className={BEAM_CLASS}
            animate={reduceMotion ? undefined : { rotate: 360 }}
            transition={{ duration: 8, ease: 'linear', repeat: Infinity }}
          />

          <div className="pointer-events-none absolute inset-px -z-10 rounded-[15px] bg-card" />

          <div>
            <label className={LABEL_CLASS} htmlFor="contact-name">
              Your name
            </label>
            <input
              className={INPUT_CLASS}
              id="contact-name"
              name="name"
              type="text"
              placeholder="Enter your name"
              required
            />
          </div>

          <div>
            <label className={LABEL_CLASS} htmlFor="contact-email">
              Email address
            </label>
            <input
              className={INPUT_CLASS}
              id="contact-email"
              name="email"
              type="email"
              placeholder="Enter your email"
              required
            />
          </div>

          <div>
            <label className={LABEL_CLASS} htmlFor="contact-subject">
              Subject
            </label>
            <input
              className={INPUT_CLASS}
              id="contact-subject"
              name="subject"
              type="text"
              placeholder="What is this about?"
              required
            />
          </div>

          <div>
            <label className={LABEL_CLASS} htmlFor="contact-message">
              Your message
            </label>
            <textarea
              className={`${INPUT_CLASS} resize-y`}
              id="contact-message"
              name="message"
              rows="5"
              placeholder="Tell me about your idea..."
              required
            />
          </div>

          <Button
            text="Send Message"
            type="submit"
            className="mt-[5px] w-full px-[22px]! py-[15px]! text-[13px]!"
          />
        </motion.form>
      </div>
    </section>
  );
}

export default Contact;