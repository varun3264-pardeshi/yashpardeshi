import { Menu, X } from 'lucide-react';
import { AnimatePresence, motion, MotionConfig, useMotionValueEvent, useScroll, useSpring } from 'motion/react';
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
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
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
              setMobileMenuOpen(false);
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

          <button
            type="button"
            className="uv-mobile-menu-btn"
            aria-expanded={mobileMenuOpen}
            aria-controls="uv-mobile-drawer"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            onClick={() => setMobileMenuOpen((open) => !open)}
          >
            {mobileMenuOpen ? <X size={16} /> : <Menu size={16} />}
            <span>{mobileMenuOpen ? 'Close' : 'Menu'}</span>
          </button>
        </header>

        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.nav
              id="uv-mobile-drawer"
              className="uv-mobile-drawer"
              aria-label="Mobile sections"
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
            >
              {NAV_ITEMS.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className="uv-mobile-drawer-link"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {item.label}
                </a>
              ))}
            </motion.nav>
          )}
        </AnimatePresence>

        <UniverseSceneCanvas scrollRef={scrollRef} introPhase={introPhase} smokeKey={replayKey} />
        <UniverseSections introPhase={introPhase} replayKey={replayKey} />
      </div>
    </MotionConfig>
  );
}

export default App;
