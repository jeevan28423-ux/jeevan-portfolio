import { useEffect, useRef, useState } from 'react';

import '../styles/Terminal.css';

function Terminal() {
  const windowRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    const element = windowRef.current;

    if (!element) return;

    // Very old browsers: just play once
    if (!('IntersectionObserver' in window)) {
      setIsPlaying(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.intersectionRatio >= 0.4) {
          // Enough of the terminal is visible: start typing
          setIsPlaying(true);
        } else if (!entry.isIntersecting) {
          // Completely off-screen: reset, so it can replay next time
          setIsPlaying(false);
        }
      },
      { threshold: [0, 0.4] }
    );

    observer.observe(element);

    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={windowRef}
      className={`terminal-window ${isPlaying ? 'is-playing' : ''}`}
    >
      <div className="terminal-header">
        <div className="terminal-dots">
          <span className="dot red"></span>
          <span className="dot yellow"></span>
          <span className="dot green"></span>
        </div>

        <span className="terminal-title">jeevan@developer: ~</span>
      </div>

      <div className="terminal-body">
        <p className="terminal-command">
          <span className="terminal-prompt">&gt;</span>
          <span className="typing first" style={{ '--chars': 6 }}>
            whoami
          </span>
        </p>

        <p className="terminal-output name-output">
          Jeevan A. — Full Stack Developer
        </p>

        <p className="terminal-command second-command">
          <span className="terminal-prompt">&gt;</span>
          <span className="typing second" style={{ '--chars': 18 }}>
            currently_learning
          </span>
        </p>

        <div className="terminal-success">
          <p>✔ React.js</p>
          <p>✔ Node.js</p>
          <p>✔ Express.js</p>
          <p>✔ MongoDB</p>
        </div>

        <p className="terminal-command third-command">
          <span className="terminal-prompt">&gt;</span>
          <span className="typing third" style={{ '--chars': 6 }}>
            status
          </span>
        </p>

        <div className="terminal-status">
          <p>Building projects...</p>
          <p>Learning every day...</p>
          <p>Turning ideas into reality.</p>
        </div>

        <span className="terminal-cursor"></span>
      </div>
    </div>
  );
}

export default Terminal;