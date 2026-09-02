import { useEffect, useRef, useState } from 'react';
import { animate, onScroll } from 'animejs';

interface StatCounterProps {
  value: number;
  suffix?: string;
  prefix?: string;
  decimals?: number;
  label: string;
}

const prefersReducedMotion = () =>
  typeof window !== 'undefined' &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const StatCounter = ({ value, suffix = '', prefix = '', decimals = 0, label }: StatCounterProps) => {
  const ref = useRef<HTMLDivElement | null>(null);
  const [display, setDisplay] = useState(prefersReducedMotion() ? value : 0);

  useEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion()) return;

    const counter = { val: 0 };
    const animation = animate(counter, {
      val: value,
      duration: 1400,
      ease: 'outExpo',
      onUpdate: () => setDisplay(counter.val),
      autoplay: onScroll({
        target: el,
        enter: 'bottom-=10% top',
        sync: false,
        onEnter: (self) => self.linked?.play(),
      }),
    });

    return () => {
      animation.revert();
    };
  }, [value]);

  return (
    <div ref={ref}>
      <div className="font-display text-5xl sm:text-6xl text-bone-100 tabular-nums">
        {prefix}
        {display.toFixed(decimals)}
        <span className="text-volt-500">{suffix}</span>
      </div>
      <p className="mt-2 text-sm uppercase tracking-widest text-bone-400">{label}</p>
    </div>
  );
};

export default StatCounter;
