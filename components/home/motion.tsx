'use client';

import { animate, inView } from 'motion/react';
import { type ReactNode, useLayoutEffect, useRef } from 'react';

/*
 * Motion for the home routes. Nothing here hides content in the server HTML: the markup is
 * always fully visible, and only these effects (after hydration) change an element's start
 * state. Every animation is opacity plus a translate of at most 8px, runs once, and
 * completes at once when keyboard focus lands inside it.
 */

/** Set on <html> once the first client render has committed (read by the route template). */
const READY_ATTR = 'data-roves-motion';
const EASE = [0.22, 1, 0.36, 1] as const;
const SHIFT = 8;
/** The intro starts from the already painted server HTML, so it only dips slightly. */
const INTRO_OPACITY = 0.82;
const INTRO_SHIFT = 6;

type Controls = { complete: () => void }[];

function motionAllowed() {
  return window.matchMedia('(prefers-reduced-motion: no-preference)').matches;
}

/** True until the first client render of the document has committed. */
export function isFirstLoad() {
  return typeof document === 'undefined' || !document.documentElement.hasAttribute(READY_ATTR);
}

export function markMotionReady() {
  document.documentElement.setAttribute(READY_ATTR, '');
}

/**
 * Hero entrance on the first load of a document. Descendants marked `data-intro="<step>"`
 * rise in reading order, one step after another. Client navigations skip it: the route
 * template animates the whole page instead.
 */
export function IntroScope({ className, children }: { className?: string; children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const controls = useRef<Controls>([]);
  const started = useRef(false);

  useLayoutEffect(() => {
    const scope = ref.current;
    if (!scope) return;
    if (!started.current) {
      started.current = true;
      const firstLoad = isFirstLoad();
      markMotionReady();
      if (firstLoad && motionAllowed()) {
        controls.current = Array.from(scope.querySelectorAll<HTMLElement>('[data-intro]')).map((el) => {
          // Hold the start state inline so staggered items do not wait at full opacity.
          el.style.opacity = String(INTRO_OPACITY);
          el.style.transform = `translateY(${INTRO_SHIFT}px)`;
          return animate(
            el,
            { opacity: [INTRO_OPACITY, 1], y: [INTRO_SHIFT, 0] },
            { duration: 0.3, ease: EASE, delay: (Number(el.dataset.intro) || 0) * 0.045 },
          );
        });
      }
    }
    const finish = () => controls.current.forEach((c) => c.complete());
    scope.addEventListener('focusin', finish);
    return () => scope.removeEventListener('focusin', finish);
  }, []);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}

/**
 * Once-only scroll reveal for a visual section. Only content that starts below the fold is
 * prepared (it is off screen, so nothing visible disappears); content already in view is left
 * alone. With `items`, the matching descendants (e.g. "li") rise one after another.
 */
export function Reveal({ className, items, children }: { className?: string; items?: string; children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const el = ref.current;
    if (!el || !motionAllowed() || el.getBoundingClientRect().top < window.innerHeight) return;

    const targets = items ? Array.from(el.querySelectorAll<HTMLElement>(items)) : [el];
    for (const target of targets) {
      target.style.opacity = '0';
      target.style.transform = `translateY(${SHIFT}px)`;
    }

    let controls: Controls = [];
    let revealed = false;
    const reveal = () => {
      if (revealed) return;
      revealed = true;
      stop();
      controls = targets.map((target, i) =>
        animate(target, { opacity: [0, 1], y: [SHIFT, 0] }, { duration: 0.5, ease: EASE, delay: i * 0.06 }),
      );
    };
    const stop = inView(el, reveal, { amount: 0.15 });
    // Keyboard focus never waits for an animation.
    const finish = () => {
      reveal();
      controls.forEach((c) => c.complete());
    };
    el.addEventListener('focusin', finish);
    return () => {
      stop();
      el.removeEventListener('focusin', finish);
      if (!revealed) {
        for (const target of targets) {
          target.style.opacity = '';
          target.style.transform = '';
        }
      }
    };
  }, [items]);

  return (
    <div ref={ref} data-reveal="" className={className}>
      {children}
    </div>
  );
}
