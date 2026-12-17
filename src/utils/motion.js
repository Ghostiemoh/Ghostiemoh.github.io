import { useEffect, useRef, useState } from 'react';

// Motion stays small and purposeful: sections fade and rise as they enter view,
// lists stagger in, charts draw their bars, and headline figures count up to
// their real value. Nothing loops or parallaxes. Every effect is neutralised by
// the prefers-reduced-motion block in index.css and by the checks below.

export const timing = {
  revealMs: 650,
  ease: 'cubic-bezier(0.23, 1, 0.32, 1)',
  staggerMs: 60,
  countMs: 1400
};

// Class string for a reveal target. `base` stays applied; the transform/opacity
// only differ while hidden. Pure and DOM-free so it can be unit tested.
export function revealClass(visible) {
  return visible ? 'reveal is-visible' : 'reveal';
}

export function prefersReducedMotion() {
  return (
    typeof window !== 'undefined' &&
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );
}

// Adds `is-visible` once the element scrolls into view. Returns { ref, visible }.
// Safe on the server and when IntersectionObserver is missing (starts visible).
export function useReveal(options = {}) {
  const { threshold = 0.15, rootMargin = '0px 0px -10% 0px', once = true } = options;
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return undefined;

    if (prefersReducedMotion() || typeof IntersectionObserver === 'undefined') {
      setVisible(true);
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisible(true);
            if (once) observer.unobserve(entry.target);
          } else if (!once) {
            setVisible(false);
          }
        });
      },
      { threshold, rootMargin }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [threshold, rootMargin, once]);

  return { ref, visible };
}

// Splits a display figure such as "₦119.29 trillion" or "14.63%" into the text
// around its first number and the number itself, so it can be counted up and
// still end on exactly the original string. Returns null when there is no number.
export function parseFigure(text) {
  const match = String(text).match(/\d[\d,]*(?:\.\d+)?/);
  if (!match) return null;
  const raw = match[0];
  const decimals = raw.includes('.') ? raw.split('.')[1].length : 0;
  return {
    prefix: text.slice(0, match.index),
    suffix: text.slice(match.index + raw.length),
    value: Number(raw.replace(/,/g, '')),
    decimals,
    grouped: raw.includes(',')
  };
}

export function formatFigure(parts, value) {
  let num = value.toFixed(parts.decimals);
  if (parts.grouped) {
    const [int, dec] = num.split('.');
    num = int.replace(/\B(?=(\d{3})+(?!\d))/g, ',') + (dec ? `.${dec}` : '');
  }
  return `${parts.prefix}${num}${parts.suffix}`;
}

const easeOutCubic = (t) => 1 - (1 - t) ** 3;

// Counts a figure up from zero once it scrolls into view. Always settles on the
// exact original text; shows it immediately under reduced motion.
export function useCountUp(text, duration = timing.countMs) {
  const { ref, visible } = useReveal({ threshold: 0.4, rootMargin: '0px' });
  const parts = parseFigure(text);
  const [display, setDisplay] = useState(() =>
    parts && !prefersReducedMotion() && typeof window !== 'undefined' ? formatFigure(parts, 0) : text
  );

  useEffect(() => {
    if (!visible || !parts) return undefined;
    if (prefersReducedMotion()) {
      setDisplay(text);
      return undefined;
    }
    let frame;
    const start = performance.now();
    const tick = (now) => {
      const t = Math.min(1, (now - start) / duration);
      setDisplay(t === 1 ? text : formatFigure(parts, parts.value * easeOutCubic(t)));
      if (t < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [visible, text, duration]);

  return { ref, display };
}
