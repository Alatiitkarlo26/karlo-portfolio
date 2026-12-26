import { useEffect, useState } from 'react';
import { motion, useScroll, useSpring } from 'motion/react';
import { useAccessibility } from '../context/AccessibilityContext';

const SECTIONS = [
  { id: 'home', label: 'Home' },
  { id: 'works', label: 'Works' },
  { id: 'skills', label: 'Skills' },
  { id: 'studio', label: 'Studio' },
  { id: 'about', label: 'About' },
  { id: 'arcade', label: 'Code Sprint' },
  { id: 'contact', label: 'Contact' },
  { id: 'accessibility', label: 'Settings' },
];

export default function ScrollProgressRail() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 240,
    damping: 32,
    restDelta: 0.001,
  });
  const [activeId, setActiveId] = useState('home');
  const { prefs } = useAccessibility();

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target?.id) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: '-35% 0px -45% 0px', threshold: [0.05, 0.2, 0.5] }
    );

    SECTIONS.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const isReduced = prefs.reducedMotion === 'reduce';

  return (
    <>
      {/* Top burnished gold scroll progress hairline */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed top-0 right-0 left-0 z-50 h-[2px] bg-transparent"
      >
        <motion.div
          style={{
            scaleX: isReduced ? scrollYProgress : scaleX,
            transformOrigin: '0% 50%',
            background: 'var(--gold-bright)',
          }}
          className="h-full w-full shadow-[0_0_10px_rgba(229,211,179,0.35)]"
        />
      </div>

      {/* Desktop quick-jump section rail */}
      <nav
        aria-label="Section quick jump"
        className="fixed top-1/2 right-4 z-30 hidden -translate-y-1/2 flex-col items-end gap-2.5 2xl:flex"
      >
        {SECTIONS.map((sec) => {
          const isActive = activeId === sec.id;
          return (
            <a
              key={sec.id}
              href={`#${sec.id}`}
              aria-current={isActive ? 'location' : undefined}
              className="group flex items-center gap-2.5 py-0.5 text-right no-underline"
            >
              <span
                className={`text-[0.65rem] font-medium uppercase tracking-[0.16em] transition-all ${
                  isActive
                    ? 'translate-x-0 text-[var(--gold-bright)] opacity-100'
                    : 'translate-x-1 text-[var(--text-muted)] opacity-0 group-hover:translate-x-0 group-hover:opacity-100 group-focus-visible:translate-x-0 group-focus-visible:opacity-100'
                }`}
              >
                {sec.label}
              </span>
              <span
                className={`block h-2 rounded-full transition-all ${
                  isActive
                    ? 'w-5 bg-[var(--gold-bright)] shadow-[0_0_8px_rgba(229,211,179,0.45)]'
                    : 'w-2 bg-[var(--border-gold)] group-hover:w-3.5 group-hover:bg-[var(--gold-accent)]'
                }`}
              />
            </a>
          );
        })}
      </nav>
    </>
  );
}
