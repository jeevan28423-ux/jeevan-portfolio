import { motion, useReducedMotion } from 'motion/react';

import '../styles/Footer.css';

const EMAIL = 'jeevan28423@gmail.com';

const NAVIGATE_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Work', href: '#projects' },
  { label: 'Contact', href: '#contact' },
];

function Footer() {
  const reduceMotion = useReducedMotion();

  return (
    <footer className="footer">
      <motion.div
        className="footer-main"
        initial={reduceMotion ? false : { opacity: 0, y: 24 }}
        whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="footer-cta-block">
          <p className="footer-label">GET IN TOUCH</p>

          <h2>
            Have a project
            <br />
            <span>in mind?</span>
          </h2>

          <a href={`mailto:${EMAIL}`} className="footer-email">
            {EMAIL}
            <span className="footer-email-arrow" aria-hidden="true">
              ↗
            </span>
          </a>
        </div>

        <nav className="footer-column" aria-label="Footer navigation">
          <p className="footer-label">NAVIGATE</p>

          <ul>
            {NAVIGATE_LINKS.map((link) => (
              <li key={link.label}>
                <a href={link.href}>{link.label}</a>
              </li>
            ))}
          </ul>
        </nav>
      </motion.div>

      <div className="footer-wordmark" aria-hidden="true">
        Jeevan<span>.A</span>
      </div>

      <div className="footer-bottom">
        <p>© {new Date().getFullYear()} Jeevan.A</p>
        <p className="footer-credit">
          Designed &amp; built by Jeevan with React &amp; Motion
        </p>
      </div>
    </footer>
  );
}

export default Footer;