import { useRef } from 'react';
import { flushSync } from 'react-dom';

import '../styles/theme-toggle.css';

const REVEAL_DURATION = '550ms';

function ThemeToggle({ theme, onThemeChange }) {
  const buttonRef = useRef(null);
  const isAnimatingRef = useRef(false);

  const isDark = theme === 'dark';

  const handleToggle = () => {
    // Ignore taps while the reveal animation is running
    if (isAnimatingRef.current) return;

    const nextTheme = isDark ? 'light' : 'dark';

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    // Fallback: no View Transitions support, or reduced motion
    if (
      typeof document.startViewTransition !== 'function' ||
      prefersReducedMotion
    ) {
      onThemeChange(nextTheme);
      return;
    }

    const root = document.documentElement;
    const rect = buttonRef.current?.getBoundingClientRect();

    // The triangle grows from the centre of the toggle button
    const x = rect ? rect.left + rect.width / 2 : window.innerWidth / 2;
    const y = rect ? rect.top + rect.height / 2 : window.innerHeight / 2;

    const cleanup = () => {
      root.removeAttribute('data-magicui-theme-vt');
      root.style.removeProperty('--triangle-x');
      root.style.removeProperty('--triangle-y');
      root.style.removeProperty('--magicui-theme-toggle-vt-duration');
      isAnimatingRef.current = false;
    };

    isAnimatingRef.current = true;

    root.style.setProperty('--triangle-x', `${x}px`);
    root.style.setProperty('--triangle-y', `${y}px`);
    root.style.setProperty(
      '--magicui-theme-toggle-vt-duration',
      REVEAL_DURATION
    );
    root.setAttribute('data-magicui-theme-vt', 'active');

    try {
      const transition = document.startViewTransition(() => {
        // Make React update the theme before the "new" snapshot is taken
        flushSync(() => {
          onThemeChange(nextTheme);
        });
      });

      // Avoid console errors if the browser skips the transition
      transition.ready.catch(() => {});
      transition.finished.then(cleanup, cleanup);
    } catch {
      cleanup();
      onThemeChange(nextTheme);
    }
  };

  return (
    <button
      ref={buttonRef}
      className={`theme-toggle ${isDark ? 'dark' : 'light'}`}
      type="button"
      onClick={handleToggle}
      aria-label={`Switch to ${isDark ? 'light' : 'dark'} theme`}
      title="Toggle theme"
    >
      <span className="theme-toggle-track">
        <span className="theme-toggle-icon sun-icon">
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <circle cx="12" cy="12" r="4" />
            <path d="M12 2v2M12 20v2M4.93 4.93l1.42 1.42M17.65 17.65l1.42 1.42M2 12h2M20 12h2M4.93 19.07l1.42-1.42M17.65 6.35l1.42-1.42" />
          </svg>
        </span>

        <span className="theme-toggle-icon moon-icon">
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M20.9 13A8.5 8.5 0 0 1 11 3.1 8.5 8.5 0 1 0 20.9 13Z" />
          </svg>
        </span>

        <span className="theme-toggle-thumb" />
      </span>
    </button>
  );
}

export default ThemeToggle;