import { useEffect, useRef } from 'react';
import { ArrowRight } from 'lucide-react';
import { animate, createScope, stagger, svg } from 'animejs';
import Marquee from './Marquee';

const marqueeItems = ['ENGINEERED IN THE CITY', 'BUILT FOR THE STREET', 'NO LIMITS', 'URBAN GRIND'];

const prefersReducedMotion = () =>
  typeof window !== 'undefined' &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const Hero = () => {
  const rootRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const reduced = prefersReducedMotion();

    const scope = createScope({ root }).add(() => {
      animate(root.querySelectorAll('[data-hero-reveal]'), {
        opacity: [0, 1],
        translateY: reduced ? 0 : [36, 0],
        delay: reduced ? 0 : stagger(130, { start: 150 }),
        duration: reduced ? 1 : 900,
        ease: 'outExpo',
      });

      if (!reduced) {
        const line = root.querySelector('[data-hero-line]');
        if (line) {
          animate(svg.createDrawable(line), {
            draw: ['0 0', '0 1'],
            duration: 700,
            ease: 'inOutQuad',
            delay: 100,
          });
        }
      }
    });

    return () => scope.revert();
  }, []);

  return (
    <section
      id="home"
      ref={rootRef}
      className="noise-overlay relative flex min-h-screen flex-col justify-center overflow-hidden bg-ink-900 pt-20"
    >
      <noscript>
        <style>{'[data-hero-reveal]{opacity:1 !important;}'}</style>
      </noscript>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/3 h-[36rem] w-[36rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-volt-500/10 blur-[140px]"
      />

      <div className="relative mx-auto flex w-full max-w-7xl flex-1 flex-col justify-center px-6 lg:px-10">
        <div
          data-hero-reveal
          className="mb-6 flex items-center gap-3 font-mono text-sm uppercase tracking-widest text-volt-500 opacity-0"
        >
          <svg width="40" height="2" aria-hidden="true">
            <line data-hero-line x1="0" y1="1" x2="40" y2="1" stroke="#CBFF3D" strokeWidth="2" />
          </svg>
          Street Engineered
        </div>

        <h1 className="font-display uppercase leading-[0.85] tracking-tightest text-bone-100">
          <span data-hero-reveal className="block text-[15vw] opacity-0 sm:text-[10vw] lg:text-[7.5vw]">
            Built For
          </span>
          <span data-hero-reveal className="block text-[15vw] text-volt-500 opacity-0 sm:text-[10vw] lg:text-[7.5vw]">
            The Grind
          </span>
        </h1>

        <p
          data-hero-reveal
          className="mt-8 max-w-xl text-lg text-bone-400 opacity-0"
        >
          Urban Grind builds performance vehicles engineered for real city streets — sharp handling,
          relentless power, and a design language that doesn't blend in.
        </p>

        <div data-hero-reveal className="mt-10 flex flex-wrap items-center gap-4 opacity-0">
          <a
            href="#lineup"
            className="group inline-flex items-center gap-2 rounded-full bg-volt-500 px-7 py-3.5 text-sm font-bold uppercase tracking-wide text-ink-950 transition-transform hover:scale-105"
          >
            Explore The Lineup
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </a>
          <a
            href="#philosophy"
            className="inline-flex items-center gap-2 rounded-full border border-ink-600 px-7 py-3.5 text-sm font-bold uppercase tracking-wide text-bone-100 transition-colors hover:border-volt-500 hover:text-volt-500"
          >
            Our Philosophy
          </a>
        </div>
      </div>

      <div data-hero-reveal className="relative opacity-0">
        <Marquee items={marqueeItems} />
      </div>

      <div className="pointer-events-none absolute bottom-8 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-3 sm:flex">
        <span className="rotate-180 font-mono text-[10px] uppercase tracking-widest text-bone-600 [writing-mode:vertical-lr]">
          Scroll
        </span>
        <div className="h-10 w-px overflow-hidden bg-ink-600">
          <div className="h-full w-px animate-scrollcue bg-volt-500 motion-reduce:animate-none" />
        </div>
      </div>
    </section>
  );
};

export default Hero;
