import { useEffect, useRef, useState } from 'react';

import '../styles/navbar.css';
import ThemeToggle from './ThemeToggle';
import Button from './Button';

const NAV_ITEMS = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Work', href: '#projects' },
  { label: 'Contact', href: '#contact' },
];

function Navbar({ theme, setTheme }) {
  const [activeSection, setActiveSection] = useState('home');
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const navbarRef = useRef(null);

  /* Add the "scrolled" class after the user scrolls a little */
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };

    handleScroll();

    window.addEventListener('scroll', handleScroll, { passive: true });

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  /* Highlight the link of the section currently on screen */
  useEffect(() => {
    const sections = NAV_ITEMS
      .map((item) => document.getElementById(item.href.substring(1)))
      .filter(Boolean);

    const observer = new IntersectionObserver(
      (entries) => {
        const visibleSections = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visibleSections.length > 0) {
          setActiveSection(visibleSections[0].target.id);
        }
      },
      {
        rootMargin: '-20% 0px -60% 0px',
        threshold: [0, 0.1, 0.25, 0.5],
      }
    );

    sections.forEach((section) => observer.observe(section));

    return () => observer.disconnect();
  }, []);

  /* Close the mobile menu on outside tap or Escape key */
  useEffect(() => {
    if (!menuOpen) return;

    const handlePointerDown = (event) => {
      if (navbarRef.current && !navbarRef.current.contains(event.target)) {
        setMenuOpen(false);
      }
    };

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
      }
    };

    document.addEventListener('pointerdown', handlePointerDown);
    document.addEventListener('keydown', handleKeyDown);

    return () => {
      document.removeEventListener('pointerdown', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [menuOpen]);

  const handleNavigation = (section) => {
    setActiveSection(section);
    setMenuOpen(false);
  };

  return (
    <header className={`navbar-wrapper ${scrolled ? 'scrolled' : ''}`}>
      <div className="navbar" ref={navbarRef}>
        <a
          href="#home"
          className="navbar-logo"
          onClick={() => handleNavigation('home')}
        >
          Jeevan<span>.A</span>
        </a>

        <nav
          className={`navbar-links ${menuOpen ? 'menu-open' : ''}`}
          id="navbar-menu"
        >
          {NAV_ITEMS.map((item) => {
            const section = item.href.substring(1);

            return (
              <a
                key={item.label}
                href={item.href}
                className={activeSection === section ? 'active' : ''}
                aria-current={activeSection === section ? 'location' : undefined}
                onClick={() => handleNavigation(section)}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        <div className="navbar-actions">
          <ThemeToggle theme={theme} onThemeChange={setTheme} />

          <Button
            text="Let's Talk"
            href="#contact"
            className="navbar-cta"
          />
        </div>

        <button
          className={`navbar-menu-toggle ${menuOpen ? 'open' : ''}`}
          type="button"
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={menuOpen}
          aria-controls="navbar-menu"
          onClick={() => setMenuOpen((previous) => !previous)}
        >
          <span></span>
          <span></span>
          <span></span>
        </button>
      </div>
    </header>
  );
}

export default Navbar;