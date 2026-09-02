import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { animate, createScope, stagger } from 'animejs';
import { useScrollReveal } from '../hooks/useScrollReveal';
import CarSilhouette from './CarSilhouette';

const categories = ['All', 'Coupe', 'Sedan', 'SUV', 'Electric'] as const;
type Category = (typeof categories)[number];

interface Model {
  id: string;
  name: string;
  category: Exclude<Category, 'All'>;
  tagline: string;
  accel: string;
  power: string;
  topSpeed: string;
}

const models: Model[] = [
  { id: '01', name: 'Grind GT', category: 'Coupe', tagline: 'The street coupe.', accel: '3.4s', power: '512 hp', topSpeed: '189 mph' },
  { id: '02', name: 'Apex RS', category: 'Sedan', tagline: 'Precision, sharpened.', accel: '3.9s', power: '456 hp', topSpeed: '178 mph' },
  { id: '03', name: 'Terra X', category: 'SUV', tagline: 'No terrain. No limits.', accel: '4.6s', power: '402 hp', topSpeed: '165 mph' },
  { id: '04', name: 'Volt One', category: 'Electric', tagline: 'Silent. Savage.', accel: '2.9s', power: '670 hp', topSpeed: '174 mph' },
];

const prefersReducedMotion = () =>
  typeof window !== 'undefined' &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const Models = () => {
  const [activeCategory, setActiveCategory] = useState<Category>('All');
  const headerRef = useScrollReveal<HTMLDivElement>({ selector: '[data-reveal]', stagger: 90 });
  const gridRef = useRef<HTMLDivElement | null>(null);

  const filtered =
    activeCategory === 'All' ? models : models.filter((model) => model.category === activeCategory);

  useEffect(() => {
    const grid = gridRef.current;
    if (!grid || prefersReducedMotion()) return;

    const scope = createScope({ root: grid }).add(() => {
      animate(grid.children, {
        opacity: [0, 1],
        translateY: [24, 0],
        delay: stagger(80),
        duration: 600,
        ease: 'outExpo',
      });
    });

    return () => scope.revert();
  }, [activeCategory]);

  return (
    <section id="lineup" className="border-t border-ink-600 bg-ink-950 py-28">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div ref={headerRef} className="mb-14 flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between">
          <div data-reveal>
            <p className="mb-4 font-mono text-sm uppercase tracking-widest text-volt-500">// The Lineup</p>
            <h2 className="font-display text-4xl uppercase leading-[0.9] tracking-tight text-bone-100 sm:text-5xl">
              Choose your weapon
            </h2>
          </div>

          <div data-reveal className="flex flex-wrap gap-3">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`rounded-full border px-5 py-2 text-sm font-medium uppercase tracking-wide transition-colors ${
                  activeCategory === category
                    ? 'border-volt-500 bg-volt-500 text-ink-950'
                    : 'border-ink-600 text-bone-400 hover:border-volt-500 hover:text-volt-500'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        <div ref={gridRef} className="grid gap-8 sm:grid-cols-2">
          {filtered.map((model) => (
            <article
              key={model.id}
              className="group overflow-hidden rounded-2xl border border-ink-600 bg-ink-800 transition-colors hover:border-volt-500/60"
            >
              <div
                className="relative flex aspect-[16/9] items-center justify-center overflow-hidden"
                style={{
                  backgroundImage:
                    'repeating-linear-gradient(115deg, transparent 0 22px, rgba(255,255,255,0.035) 22px 23px)',
                }}
              >
                <span className="absolute left-5 top-5 font-mono text-xs uppercase tracking-widest text-bone-600">
                  {model.id} / {model.category}
                </span>
                <CarSilhouette className="h-24 w-auto text-bone-600 transition-transform duration-500 ease-out group-hover:-translate-x-2 group-hover:text-volt-500 sm:h-28" />
              </div>

              <div className="p-7">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h3 className="font-display text-2xl uppercase tracking-tight text-bone-100">
                      {model.name}
                    </h3>
                    <p className="mt-1 text-sm text-bone-400">{model.tagline}</p>
                  </div>
                  <ArrowUpRight className="h-5 w-5 shrink-0 text-bone-600 transition-colors group-hover:text-volt-500" />
                </div>

                <dl className="mt-6 grid grid-cols-3 gap-3 border-t border-ink-600 pt-5 font-mono text-sm">
                  <div>
                    <dt className="text-xs uppercase tracking-widest text-bone-600">0–60</dt>
                    <dd className="mt-1 text-bone-100">{model.accel}</dd>
                  </div>
                  <div>
                    <dt className="text-xs uppercase tracking-widest text-bone-600">Power</dt>
                    <dd className="mt-1 text-bone-100">{model.power}</dd>
                  </div>
                  <div>
                    <dt className="text-xs uppercase tracking-widest text-bone-600">Top Speed</dt>
                    <dd className="mt-1 text-bone-100">{model.topSpeed}</dd>
                  </div>
                </dl>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Models;
