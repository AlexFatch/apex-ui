import { useState, useEffect } from 'react';

/**
 * useAnimatedNumber — smoothly animates a numeric value on mount or change.
 *
 * @param {number} target   - The number to animate to
 * @param {number} duration - Animation duration in ms (default: 900)
 * @returns {number} current display value
 */
export function useAnimatedNumber(target, duration = 900) {
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    const start = Date.now();
    const end = parseFloat(String(target).replace(/[^0-9.]/g, ''));
    const timer = setInterval(() => {
      const progress = Math.min((Date.now() - start) / duration, 1);
      const ease = 1 - Math.pow(1 - progress, 3); // cubic ease-out
      setDisplay(Math.floor(ease * end));
      if (progress === 1) clearInterval(timer);
    }, 16);
    return () => clearInterval(timer);
  }, [target, duration]);

  return display;
}
