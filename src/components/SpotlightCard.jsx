import { useRef } from 'react';
import { useAccessibility } from '../context/AccessibilityContext';

export default function SpotlightCard({ children, className = '', as = 'div', ...rest }) {
  const ref = useRef(null);
  const { prefs } = useAccessibility();
  const Tag = as;

  const handlePointerMove = (e) => {
    if (prefs.reducedMotion === 'reduce' || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    ref.current.style.setProperty('--spot-x', `${x}px`);
    ref.current.style.setProperty('--spot-y', `${y}px`);
  };

  return (
    <Tag
      ref={ref}
      onPointerMove={handlePointerMove}
      className={`spotlight-surface ${className}`}
      {...rest}
    >
      {children}
    </Tag>
  );
}
