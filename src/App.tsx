import { Menu, X } from 'lucide-react';
import { AnimatePresence, motion, MotionConfig } from 'motion/react';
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
  const railRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let stableInnerH = window.innerHeight;
    let lastInnerW = window.innerWidth;
    let maxScroll = Math.max(1, document.documentElement.scrollHeight - stableInnerH);
    const updateMax = () => {
      if (Math.abs(window.innerWidth - lastInnerW) > 2) {
        stableInnerH = window.innerHeight;
        lastInnerW = window.innerWidth;
      }
      maxScroll = Math.max(1, document.documentElement.scrollHeight - stableInnerH);
    };
    const onScroll = () => {
      const p = Math.min(1, Math.max(0, window.scrollY / maxScroll));
      scrollRef.current = p;
      if (railRef.current) {
        railRef.current.style.transform = `scaleX(${p})`;
      }
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', updateMax, { passive: true });
    const observer =
      typeof ResizeObserver !== 'undefined'
        ? new ResizeObserver(() => {
            updateMax();
            onScroll();
          })
        : null;
    observer?.observe(document.body);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', updateMax);
      observer?.disconnect();
    };
  }, []);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setIntroPhase('name');
    }, 1050);
    return () => window.clearTimeout(timer);
  }, [replayKey]);

  return (
    <MotionConfig reducedMotion="user">
      <div>
        <div ref={railRef} className="uv-scroll-rail" aria-hidden="true" />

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
