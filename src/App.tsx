import { motion, MotionConfig, useMotionValueEvent, useScroll, useSpring } from 'motion/react';
import { useEffect, useRef, useState } from 'react';
import { UniverseSections } from './components/hud/UniverseSections';
import { UniverseSceneCanvas } from './components/three/UniverseSceneCanvas';

const NAV_ITEMS = [
  { href: '#about', label: 'About' },
  { href: '#work', label: 'Work' },
  { href: '#skills', label: 'Skills' },
  { href: '#experience', label: 'Experience' },
  { href: '#journey', label: 'Journey' },
  { href: '#credentials', label: 'Credentials' },
  { href: '#contact', label: 'Contact' },
];

export function App() {
  const [introPhase, setIntroPhase] = useState<'portfolio' | 'name'>('portfolio');
  const [replayKey, setReplayKey] = useState(0);
  const scrollRef = useRef(0);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 180, damping: 28, restDelta: 0.001 });

  useMotionValueEvent(scrollYProgress, 'change', (latest) => {
    scrollRef.current = latest;
  });

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setIntroPhase('name');
    }, 1050);
    return () => window.clearTimeout(timer);
  }, [replayKey]);

  return (
    <MotionConfig reducedMotion="user">
      <div>
        <motion.div className="uv-scroll-rail" style={{ scaleX }} aria-hidden="true" />

        <header className="uv-navbar">
          <a
            href="#hero"
            className="uv-brand-mark"
            title="Click to replay smoke reveal & particle intro"
            onClick={() => {
              setReplayKey((k) => k + 1);
              setIntroPhase('portfolio');
            }}
          >
            Yash <span className="uv-serif-italic">Pardeshi</span>
          </a>

          <nav className="uv-nav-links" aria-label="Primary sections">
            {NAV_ITEMS.map((item) => (
              <a key={item.href} href={item.href}>
                {item.label}
              </a>
            ))}
          </nav>
        </header>

        <UniverseSceneCanvas scrollRef={scrollRef} introPhase={introPhase} smokeKey={replayKey} />
        <UniverseSections introPhase={introPhase} replayKey={replayKey} />
      </div>
    </MotionConfig>
  );
}

export default App;
