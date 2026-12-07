import { useEffect, useRef, useState } from 'react';

import ThemeToggle from './ThemeToggle';
import Button from './Button';

const NAV_ITEMS = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Work', href: '#projects' },
  { label: 'Contact', href: '#contact' },
];

/* Glass look at the top of the page */
const GLASS_TOP =
  'min-h-[58px] border-border bg-[color-mix(in_srgb,var(--card)_82%,transparent)] shadow-[0_12px_35px_rgba(0,0,0,0.09)] [backdrop-filter:blur(18px)] [-webkit-backdrop-filter:blur(18px)] max-[767px]:min-h-[52px]';

/* More transparent glass after scrolling */
const GLASS_SCROLLED =
  'min-h-[54px] border-[color:color-mix(in_srgb,var(--border)_70%,transparent)] bg-[color-mix(in_srgb,var(--card)_52%,transparent)] shadow-[0_8px_28px_rgba(0,0,0,0.07)] [backdrop-filter:blur(22px)_saturate(160%)] [-webkit-backdrop-filter:blur(22px)_saturate(160%)] max-[767px]:min-h-[50px]';

const LINK_BASE =
  'relative rounded-[30px] px-[13px] py-[9px] text-[0.88rem] font-semibold transition-[color,background-color,transform] duration-[250ms] active:[transform:scale(0.96)] max-[767px]:rounded-[13px] max-[767px]:px-4 max-[767px]:py-[13px] max-[767px]:text-[0.95rem] motion-reduce:transition-none';

const LINK_ACTIVE = 'bg-surface text-accent';
const LINK_IDLE =
  'text-muted hover:bg-surface hover:text-foreground active:bg-surface active:text-foreground';

const MENU_OPEN =
  'max-[767px]:visible max-[767px]:pointer-events-auto max-[767px]:opacity-100 max-[767px]:[transform:translateY(0)]';
const MENU_CLOSED =
  'max-[767px]:invisible max-[767px]:pointer-events-none max-[767px]:opacity-0 max-[767px]:[transform:translateY(-8px)]';

const BAR_BASE =
  'block h-[3px] w-[22px] rounded-[3px] bg-foreground transition-[transform,opacity] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none';

function Navbar({ theme, setTheme }) {
  const [activeSection, setActiveSection] = useState('home');
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const navbarRef = useRef(null);

  /* Make the glass more transparent after the user scrolls a little */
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
    <header className="pointer-events-none fixed top-3 left-0 z-[1000] w-full px-6 max-[767px]:top-[9px] max-[767px]:px-3 max-[380px]:px-[10px]">
      <div
        ref={navbarRef}
        className={`pointer-events-auto relative mx-auto flex w-[min(100%,1100px)] items-center justify-between gap-5 rounded-full border py-[6px] pr-[14px] pl-[22px] transition-[background-color,border-color,box-shadow,min-height] duration-[350ms] max-[767px]:gap-2 max-[767px]:pr-[10px] max-[767px]:pl-[17px] max-[380px]:pl-[15px] motion-reduce:transition-none ${
          scrolled ? GLASS_SCROLLED : GLASS_TOP
        }`}
      >
        <a
          href="#home"
          className="text-[1.35rem] font-extrabold tracking-[-1px] whitespace-nowrap text-foreground max-[767px]:text-[1.2rem] max-[380px]:text-[1.1rem]"
          onClick={() => handleNavigation('home')}
        >
          Jeevan<span className="text-accent">.A</span>
        </a>

        <nav
          id="navbar-menu"
          className={`flex items-center justify-center gap-2 transition-[opacity,transform,visibility] duration-[220ms] max-[767px]:absolute max-[767px]:top-[calc(100%+10px)] max-[767px]:right-0 max-[767px]:left-0 max-[767px]:flex-col max-[767px]:items-stretch max-[767px]:gap-[5px] max-[767px]:rounded-[22px] max-[767px]:border max-[767px]:border-border max-[767px]:bg-card max-[767px]:p-3 max-[767px]:shadow-[0_14px_35px_rgba(0,0,0,0.12)] motion-reduce:transition-none ${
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
          className="hidden h-11 w-11 shrink-0 cursor-pointer flex-col items-center justify-center gap-[5px] rounded-full bg-transparent p-0 [-webkit-tap-highlight-color:transparent] transition-[background-color,transform] duration-[250ms] active:bg-surface active:[transform:scale(0.9)] focus-visible:outline-2 focus-visible:outline-solid focus-visible:outline-accent focus-visible:outline-offset-2 max-[767px]:flex motion-reduce:transition-none"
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