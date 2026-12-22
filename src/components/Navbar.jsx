import { useEffect, useRef, useState } from 'react';

import ThemeToggle from './ThemeToggle';
import Button from './Button';

const NAV_ITEMS = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Work', href: '#projects' },
  { label: 'Contact', href: '#contact' },
];

const HEADER_SHOWN = 'visible opacity-100 [transform:translateY(0)]';
const HEADER_HIDDEN =
  'invisible opacity-0 [transform:translateY(-100%)] motion-reduce:[transform:none]';

const LINK_BASE =
  'relative px-3 py-2 font-mono text-xs font-medium uppercase tracking-[1.5px] transition-colors duration-200 [-webkit-tap-highlight-color:transparent] max-[767px]:rounded-md max-[767px]:px-4 max-[767px]:py-[14px] max-[767px]:text-[13px] motion-reduce:transition-none';

const LINK_ACTIVE =
  'text-accent after:absolute after:inset-x-3 after:bottom-[2px] after:h-px after:bg-accent max-[767px]:bg-surface max-[767px]:after:hidden';

const LINK_IDLE =
  'text-muted hover:text-foreground active:text-foreground max-[767px]:active:bg-surface';

const MENU_OPEN =
  'max-[767px]:visible max-[767px]:pointer-events-auto max-[767px]:opacity-100 max-[767px]:[transform:translateY(0)]';
const MENU_CLOSED =
  'max-[767px]:invisible max-[767px]:pointer-events-none max-[767px]:opacity-0 max-[767px]:[transform:translateY(-8px)]';

const BAR_BASE =
  'block h-[3px] w-[22px] rounded-[3px] bg-foreground transition-[transform,opacity] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none';

function Navbar({ theme, setTheme }) {
  const [activeSection, setActiveSection] = useState('home');
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrollingDown, setScrollingDown] = useState(false);
  const [focused, setFocused] = useState(false);

  const navbarRef = useRef(null);
  const lastY = useRef(0);

  useEffect(() => {
    lastY.current = Math.max(window.scrollY, 0);

    const handleScroll = () => {
      const y = Math.max(window.scrollY, 0);

      if (y < 80) {
        setScrollingDown(false);
        lastY.current = y;
        return;
      }

      const diff = y - lastY.current;

      if (Math.abs(diff) < 6) return;

      setScrollingDown(diff > 0);
      lastY.current = y;
    };

    handleScroll();

    window.addEventListener('scroll', handleScroll, { passive: true });

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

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

  const hidden = scrollingDown && !menuOpen && !focused;

  return (
    <header
      className={`fixed top-0 left-0 z-[1000] w-full border-b border-border bg-background transition-[transform,opacity,visibility] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:duration-200 ${
        hidden ? HEADER_HIDDEN : HEADER_SHOWN
      }`}
    >
      <div
        ref={navbarRef}
        onFocus={(event) => {
          if (event.target.matches(':focus-visible')) setFocused(true);
        }}
        onBlur={() => setFocused(false)}
        className="flex h-16 w-full items-center justify-between gap-5 px-[8%] max-[767px]:h-14 max-[767px]:gap-2 max-[767px]:px-[7%]"
      >
        <a
          href="#home"
          className="text-[1.35rem] font-extrabold tracking-[-1px] whitespace-nowrap text-foreground max-[767px]:text-[1.2rem]"
          onClick={() => handleNavigation('home')}
        >
          Jeevan<span className="text-accent">.A</span>
        </a>

        <nav
          id="navbar-menu"
          className={`flex items-center justify-center gap-2 transition-[opacity,transform,visibility] duration-[220ms] max-[767px]:absolute max-[767px]:top-full max-[767px]:right-0 max-[767px]:left-0 max-[767px]:flex-col max-[767px]:items-stretch max-[767px]:gap-1 max-[767px]:border-y max-[767px]:border-border max-[767px]:bg-card max-[767px]:px-[7%] max-[767px]:py-3 motion-reduce:transition-none ${
            menuOpen ? MENU_OPEN : MENU_CLOSED
          }`}
        >
          {NAV_ITEMS.map((item) => {
            const section = item.href.substring(1);
            const isActive = activeSection === section;

            return (
              <a
                key={item.label}
                href={item.href}
                className={`${LINK_BASE} ${isActive ? LINK_ACTIVE : LINK_IDLE}`}
                aria-current={isActive ? 'location' : undefined}
                onClick={() => handleNavigation(section)}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        <div className="flex shrink-0 items-center gap-[13px] max-[767px]:ml-auto max-[767px]:gap-[9px]">
          <ThemeToggle theme={theme} onThemeChange={setTheme} />

          <Button
            text="Let's Talk"
            href="#contact"
            className="max-[767px]:hidden"
          />
        </div>

        <button
          type="button"
          className="hidden h-11 w-11 shrink-0 cursor-pointer flex-col items-center justify-center gap-[5px] rounded-md bg-transparent p-0 [-webkit-tap-highlight-color:transparent] transition-[background-color,transform] duration-[250ms] active:bg-surface active:[transform:scale(0.9)] focus-visible:outline-2 focus-visible:outline-solid focus-visible:outline-accent focus-visible:outline-offset-2 max-[767px]:flex motion-reduce:transition-none"
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={menuOpen}
          aria-controls="navbar-menu"
          onClick={() => setMenuOpen((previous) => !previous)}
        >
          <span
            className={`${BAR_BASE} ${
              menuOpen ? '[transform:translateY(8px)_rotate(45deg)]' : ''
            }`}
          ></span>
          <span
            className={`${BAR_BASE} ${
              menuOpen ? 'opacity-0 [transform:scaleX(0)]' : ''
            }`}
          ></span>
          <span
            className={`${BAR_BASE} ${
              menuOpen ? '[transform:translateY(-8px)_rotate(-45deg)]' : ''
            }`}
          ></span>
        </button>
      </div>
    </header>
  );
}

export default Navbar;