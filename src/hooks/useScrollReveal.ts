import { useEffect, useRef } from 'react';
import { animate, createScope, onScroll, stagger } from 'animejs';

interface ScrollRevealOptions {
  selector?: string;
  stagger?: number;
  distance?: number;
  duration?: number;
}

const prefersReducedMotion = () =>
  typeof window !== 'undefined' &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

export function useScrollReveal<T extends HTMLElement = HTMLDivElement>(
  options: ScrollRevealOptions = {}
) {
  const rootRef = useRef<T | null>(null);
  const { selector, stagger: staggerDelay = 90, distance = 48, duration = 900 } = options;

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const targets = selector ? root.querySelectorAll(selector) : root.children;
    if (!targets.length) return;

    if (prefersReducedMotion()) {
      return;
    }

    const scope = createScope({ root }).add(() => {
      animate(targets, {
        opacity: [0, 1],
        translateY: [distance, 0],
        delay: stagger(staggerDelay),
        duration,
        ease: 'outExpo',
        autoplay: onScroll({
          target: root,
          enter: 'bottom-=12% top',
          sync: false,
          onEnter: (self) => self.linked?.play(),
        }),
      });
    });

    return () => scope.revert();
  }, [selector, staggerDelay, distance, duration]);

  return rootRef;
}
