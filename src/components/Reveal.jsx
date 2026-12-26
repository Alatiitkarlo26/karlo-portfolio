import { useRef } from 'react';
import { motion, useInView } from 'motion/react';
import { useAccessibility } from '../context/AccessibilityContext';

export const OTTO_EASE = [0.43, 0.195, 0.02, 1];

export function Reveal({
  children,
  delay = 0,
  y = 20,
  className = '',
  as = 'div',
}) {
  const Component = motion[as] || motion.div;

  return (
    <Component
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{
        duration: 0.78,
        delay,
        ease: OTTO_EASE,
      }}
      className={className}
    >
      {children}
    </Component>
  );
}

export function MaskedLine({
  children,
  delay = 0,
  className = '',
  immediate = false,
}) {
  const { prefs } = useAccessibility();
  const isReduced = prefs.reducedMotion === 'reduce';
  const containerRef = useRef(null);
  const isInView = useInView(containerRef, { once: true, amount: 0.1 });

  if (isReduced) {
    return <span className={`block ${className}`}>{children}</span>;
  }

  const shouldReveal = immediate || isInView;

  return (
    <span ref={containerRef} className="block overflow-hidden pb-[0.06em]">
      <motion.span
        initial={{ y: '108%', opacity: 0 }}
        animate={shouldReveal ? { y: '0%', opacity: 1 } : { y: '108%', opacity: 0 }}
        transition={{
          duration: 0.88,
          delay,
          ease: OTTO_EASE,
        }}
        className={`block ${className}`}
      >
        {children}
      </motion.span>
    </span>
  );
}

export function CurtainReveal({
  children,
  delay = 0,
  className = '',
}) {
  const { prefs } = useAccessibility();
  const isReduced = prefs.reducedMotion === 'reduce';
  const containerRef = useRef(null);
  const isInView = useInView(containerRef, { once: true, amount: 0.1 });

  if (isReduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <div ref={containerRef} className={className}>
      <motion.div
        initial={{
          opacity: 0.01,
          y: 18,
          clipPath: 'inset(10% 0% 0% 0% round 16px)',
        }}
        animate={
          isInView
            ? {
                opacity: 1,
                y: 0,
                clipPath: 'inset(0% 0% 0% 0% round 16px)',
              }
            : {
                opacity: 0.01,
                y: 18,
                clipPath: 'inset(10% 0% 0% 0% round 16px)',
              }
        }
        transition={{
          duration: 0.85,
          delay,
          ease: OTTO_EASE,
        }}
        className="flex h-full w-full flex-col"
      >
        {children}
      </motion.div>
    </div>
  );
}
