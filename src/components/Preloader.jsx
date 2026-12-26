import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { useAccessibility } from '../context/AccessibilityContext';
import { OTTO_EASE } from './Reveal';

const SESSION_KEY = 'karlo-intro-played';

export default function Preloader({ replaySignal = 0 }) {
  const { prefs } = useAccessibility();
  const isReduced = prefs.reducedMotion === 'reduce';

  const [visible, setVisible] = useState(() => {
    if (typeof window === 'undefined') return false;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return false;
    try {
      return !sessionStorage.getItem(SESSION_KEY);
    } catch {
      return true;
    }
  });
  const [progress, setProgress] = useState(0);
  const [opening, setOpening] = useState(false);

  useEffect(() => {
    if (replaySignal > 0 && !isReduced) {
      setProgress(0);
      setOpening(false);
      setVisible(true);
    }
  }, [replaySignal, isReduced]);

  useEffect(() => {
    if (!visible || isReduced) {
      if (isReduced) setVisible(false);
      return;
    }

    let frameId;
    let holdTimer;
    let closeTimer;
    const countDuration = 1800;
    const holdDuration = 650;
    const irisDuration = 920;
    const start = performance.now();

    const step = (now) => {
      const t = Math.min(1, (now - start) / countDuration);
      // Smooth ease-out climb so 0% -> 100% is clearly readable
      const eased = 1 - Math.pow(1 - t, 3);
      setProgress(Math.round(eased * 100));

      if (t < 1) {
        frameId = requestAnimationFrame(step);
      } else {
        holdTimer = setTimeout(() => {
          setOpening(true);
          try {
            sessionStorage.setItem(SESSION_KEY, '1');
          } catch {
            /* ignore */
          }
          closeTimer = setTimeout(() => {
            setVisible(false);
            setOpening(false);
          }, irisDuration);
        }, holdDuration);
      }
    };

    frameId = requestAnimationFrame(step);
    return () => {
      cancelAnimationFrame(frameId);
      clearTimeout(holdTimer);
      clearTimeout(closeTimer);
    };
  }, [visible, isReduced]);

  if (!visible || isReduced) return null;

  return (
    <div
      data-opening={opening ? 'true' : 'false'}
      aria-hidden="true"
      className={`preloader-iris fixed inset-0 z-[100] flex items-center justify-center bg-[#0c0c0c] text-[#ededed] ${
        opening ? 'pointer-events-none' : 'pointer-events-auto'
      }`}
    >
      <div className="flex items-center gap-7 sm:gap-11">
        {/* Left masked brand rise */}
        <span className="w-20 overflow-hidden text-right sm:w-24">
          <motion.span
            initial={{ y: '110%' }}
            animate={{ y: '0%' }}
            transition={{ duration: 0.75, ease: OTTO_EASE }}
            className="font-display block text-xs font-semibold uppercase tracking-[0.28em] text-[#e5d3b3] sm:text-sm"
          >
            Karlo
          </motion.span>
        </span>

        {/* Center framed </> diamond medallion */}
        <motion.div
          initial={{ scale: 0.45, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.7, ease: [0.2, 0.2, 0.1, 1] }}
          className="flex h-20 w-20 items-center justify-center rounded-2xl border border-[#e5d3b3]/50 bg-[#141414] shadow-[0_0_40px_rgba(229,211,179,0.12)]"
        >
          <svg viewBox="0 0 36 36" className="h-10 w-10 text-[#e5d3b3]" fill="none">
            <circle cx="18" cy="18" r="15" stroke="currentColor" strokeWidth="1" opacity="0.4" />
            <path d="M18 6.5L29.5 18L18 29.5L6.5 18Z" stroke="currentColor" strokeWidth="1" opacity="0.35" />
            <path
              d="M13.5 14L9.5 18L13.5 22M22.5 14L26.5 18L22.5 22M19.8 12.5L16.2 23.5"
              stroke="currentColor"
              strokeWidth="1.65"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </motion.div>

        {/* Right tabular percentage counter */}
        <span className="w-20 overflow-hidden text-left sm:w-24">
          <motion.span
            initial={{ y: '110%' }}
            animate={{ y: '0%' }}
            transition={{ duration: 0.75, delay: 0.12, ease: OTTO_EASE }}
            className="block font-mono text-xs font-medium tabular-nums tracking-[0.16em] text-[#c4c4c4] sm:text-sm"
          >
            {progress}%
          </motion.span>
        </span>
      </div>
    </div>
  );
}
