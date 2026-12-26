import { useState } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { ChevronDown } from 'lucide-react';
import heroBust from '../assets/hero-bust.jpg';
import heroPortrait from '../assets/hero-portrait.jpg';
import { profile } from '../data/portfolioData';
import { useAccessibility } from '../context/AccessibilityContext';
import { MaskedLine, OTTO_EASE } from './Reveal';

export default function Hero() {
  const { prefs } = useAccessibility();
  const isReduced = prefs.reducedMotion === 'reduce';

  const [isFlipped, setIsFlipped] = useState(false);
  const [isPinned, setIsPinned] = useState(false);

  const { scrollY } = useScroll();
  const stageY = useTransform(scrollY, [0, 720], [0, 56]);
  const duskOpacity = useTransform(scrollY, [0, 620], [0, 0.56]);
  const watermarkY = useTransform(scrollY, [0, 680], ['26%', '-4%']);

  const handleTogglePin = () => {
    if (isPinned) {
      setIsPinned(false);
      setIsFlipped(false);
    } else {
      setIsPinned(true);
      setIsFlipped(true);
    }
  };

  const handleMouseEnter = () => {
    if (!isPinned) setIsFlipped(true);
  };

  const handleMouseLeave = () => {
    if (!isPinned) setIsFlipped(false);
  };

  return (
    <section
      id="home"
      className="hero-atmosphere relative flex min-h-[calc(100dvh-73px)] flex-col justify-between overflow-hidden pt-6 pb-0 lg:pt-8"
    >
      <motion.div
        style={isReduced ? undefined : { y: stageY }}
        className="mx-auto grid w-full max-w-6xl flex-1 grid-cols-1 items-center gap-10 px-6 lg:grid-cols-12 lg:gap-8 lg:px-10"
      >
        {/* Left column: Masked line-rise typography, persuasive bio, primary actions */}
        <div className="relative z-20 lg:col-span-5">
          <h1 className="font-display heading-balance m-0">
            <MaskedLine
              immediate
              delay={0.1}
              className="text-[clamp(0.95rem,1.5vw,1.25rem)] font-medium uppercase tracking-[0.14em] text-[var(--gold-accent)]"
            >
              Yet The Craft Of
            </MaskedLine>
            <MaskedLine
              immediate
              delay={0.22}
              className="mt-1.5 text-[clamp(2.6rem,5.2vw,4.6rem)] font-bold leading-[1.03] tracking-[-0.025em] text-[var(--text-primary)]"
            >
              Karlo Alatiit
            </MaskedLine>
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.34, ease: OTTO_EASE }}
            className="prose-pretty mt-6 max-w-[46ch] text-base leading-[1.68] text-[var(--text-secondary)] sm:text-[1.0625rem]"
          >
            {profile.bio}
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.72, delay: 0.42, ease: OTTO_EASE }}
            className="mt-3 text-xs font-medium uppercase tracking-[0.18em] text-[var(--text-muted)]"
          >
            {profile.role}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.78, delay: 0.5, ease: OTTO_EASE }}
            className="mt-8 flex flex-wrap items-center gap-4"
          >
            <a
              href="#works"
              className="btn-outline-gold group inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-[var(--border-gold)] bg-[color-mix(in_srgb,var(--bg-elevated)_75%,transparent)] px-6 py-2.5 text-xs font-medium uppercase tracking-[0.2em] text-[var(--text-primary)] no-underline hover:text-[var(--gold-bright)]"
            >
              Works
              <ChevronDown
                className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-y-0.5"
                aria-hidden="true"
              />
            </a>

            <a
              href="#contact"
              style={{ background: 'var(--cta-bg)', color: 'var(--cta-text)' }}
              className="btn-gold-sheen inline-flex min-h-[44px] items-center justify-center rounded-lg px-7 py-2.5 text-xs font-semibold uppercase tracking-[0.2em] no-underline shadow-[0_10px_28px_rgba(229,211,179,0.16)]"
            >
              Get In Touch
            </a>
          </motion.div>
        </div>

        {/* Right column: Unified 3D flipping framed portrait */}
        <motion.div
          initial={
            isReduced
              ? { opacity: 1 }
              : { opacity: 0, y: 20, clipPath: 'inset(8% 0% 0% 0% round 16px)' }
          }
          animate={{ opacity: 1, y: 0, clipPath: 'inset(0% 0% 0% 0% round 16px)' }}
          transition={{ duration: 0.92, delay: 0.2, ease: OTTO_EASE }}
          className="relative flex items-center justify-center lg:col-span-7 lg:justify-end"
        >
          <div
            style={{ perspective: 1400 }}
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
            onClick={handleTogglePin}
            role="button"
            tabIndex={0}
            aria-pressed={isFlipped}
            aria-label="Flip portrait between obsidian sculpture and Jian Karlo Alatiit formal photo"
            onKeyDown={(e) => {
              if (e.key === 'Enter') {
                handleTogglePin();
              } else if (e.key === ' ') {
                e.preventDefault();
              }
            }}
            onKeyUp={(e) => {
              if (e.key === ' ') {
                handleTogglePin();
              }
            }}
            className="relative z-10 w-full max-w-[520px] cursor-pointer rounded-2xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--gold-bright)]"
          >
            <motion.div
              initial={false}
              animate={
                isReduced
                  ? { rotateY: 0 }
                  : { rotateY: isFlipped ? 180 : 0 }
              }
              transition={{
                type: 'spring',
                stiffness: 185,
                damping: 25,
                mass: 0.9,
              }}
              style={{ transformStyle: 'preserve-3d' }}
              className="grid w-full grid-cols-1"
            >
              {/* FRONT FACE: Aligned rounded border + Obsidian Classical Bust */}
              <div
                aria-hidden={isFlipped}
                style={{
                  gridArea: '1 / 1',
                  backfaceVisibility: 'hidden',
                  WebkitBackfaceVisibility: 'hidden',
                }}
                className={`relative overflow-hidden rounded-2xl border border-[var(--border-gold)] bg-[#0c0c0c] shadow-[0_28px_70px_rgba(0,0,0,0.5)] transition-opacity duration-300 ${
                  isReduced && isFlipped ? 'opacity-0' : 'opacity-100'
                }`}
              >
                <img
                  src={heroBust}
                  alt="Sculptural dark obsidian classical bust artwork"
                  className="block aspect-square w-full scale-[1.16] object-cover object-[50%_22%]"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0c0c0c]/75 via-transparent to-transparent"
                />
              </div>

              {/* BACK FACE: Aligned rounded border + Color-Balanced Formal Tuxedo Portrait */}
              <div
                aria-hidden={!isFlipped}
                style={{
                  gridArea: '1 / 1',
                  transform: isReduced ? 'none' : 'rotateY(180deg)',
                  backfaceVisibility: 'hidden',
                  WebkitBackfaceVisibility: 'hidden',
                }}
                className={`relative overflow-hidden rounded-2xl border border-[var(--border-gold)] bg-[#0c0c0c] shadow-[0_28px_70px_rgba(0,0,0,0.5)] transition-opacity duration-300 ${
                  isReduced && !isFlipped ? 'opacity-0' : 'opacity-100'
                }`}
              >
                <img
                  src={heroPortrait}
                  alt="Jian Karlo Alatiit wearing a formal black tuxedo in three-quarter profile"
                  className="portrait-backdrop-grade block aspect-square w-full scale-[1.03] object-cover object-[50%_15%]"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0"
                  style={{
                    background:
                      'radial-gradient(ellipse 72% 76% at 50% 42%, transparent 52%, rgba(12, 12, 12, 0.72) 100%)',
                  }}
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0c0c0c]/80 via-transparent to-transparent"
                />
              </div>
            </motion.div>
          </div>
        </motion.div>
      </motion.div>

      {/* Scroll-scrubbed Hero dusk veil (OTTO hero-dusk) */}
      {!isReduced && (
        <motion.div
          aria-hidden="true"
          style={{ opacity: duskOpacity }}
          className="pointer-events-none absolute inset-0 z-20 bg-[var(--bg-canvas)]"
        />
      )}

      {/* Monumental watermark typography gliding into Selected Works */}
      <div aria-hidden="true" className="pointer-events-none relative z-30 mt-4 flex justify-center overflow-hidden select-none lg:mt-0">
        <motion.span
          style={isReduced ? undefined : { y: watermarkY }}
          className="font-display translate-y-[26%] text-[clamp(4.2rem,14vw,10.5rem)] font-semibold leading-none tracking-[0.22em] text-[var(--watermark-color)] uppercase"
        >
          WORKS
        </motion.span>
      </div>
    </section>
  );
}
