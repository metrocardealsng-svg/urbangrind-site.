import { Gauge, Compass, Wrench } from 'lucide-react';
import { useScrollReveal } from '../hooks/useScrollReveal';
import StatCounter from './StatCounter';

const pillars = [
  {
    icon: Gauge,
    title: 'Precision Engineering',
    description: 'Every chassis is tuned on real city streets, not just the track — built for how you actually drive.',
  },
  {
    icon: Compass,
    title: 'Urban-First Design',
    description: 'Tight turning radii, sharp sightlines, and proportions drawn for dense, unpredictable roads.',
  },
  {
    icon: Wrench,
    title: 'Relentless Testing',
    description: 'Thousands of hours logged in traffic, on gravel, and in the rain before a single unit ships.',
  },
];

const stats = [
  { value: 670, suffix: ' HP', label: 'Peak Output' },
  { value: 2.9, suffix: 's', decimals: 1, label: '0–60 MPH' },
  { value: 48, suffix: '+', label: 'Global Markets' },
  { value: 3, label: 'Design Studios' },
];

const Philosophy = () => {
  const revealRef = useScrollReveal<HTMLDivElement>({ selector: '[data-reveal]', stagger: 100 });

  return (
    <section id="philosophy" className="border-t border-ink-600 bg-ink-900 py-28">
      <div ref={revealRef} className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="grid gap-16 lg:grid-cols-2 lg:gap-24">
          <div data-reveal>
            <p className="mb-4 font-mono text-sm uppercase tracking-widest text-volt-500">
              // Philosophy
            </p>
            <h2 className="font-display text-4xl uppercase leading-[0.9] tracking-tight text-bone-100 sm:text-5xl">
              Engineered for
              <br />
              the city grind
            </h2>
            <p className="mt-6 max-w-lg text-bone-400">
              Urban Grind started with a simple frustration: performance cars built for the open track,
              sold to people who drive potholes, roundabouts, and gridlock. We build for the second group.
            </p>
            <p className="mt-4 max-w-lg text-bone-400">
              Every model is developed in-house by a small team obsessed with how a car actually feels
              at low speed, in traffic, on a wet corner at midnight — not just at 150 mph on a closed track.
            </p>

            <div className="mt-12 space-y-8">
              {pillars.map((pillar) => (
                <div key={pillar.title} className="flex gap-5">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-ink-600">
                    <pillar.icon className="h-5 w-5 text-volt-500" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-bone-100">{pillar.title}</h3>
                    <p className="mt-1 text-sm text-bone-400">{pillar.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div
            data-reveal
            className="grid grid-cols-2 gap-x-8 gap-y-12 self-start rounded-2xl border border-ink-600 bg-ink-800 p-10 sm:p-12"
          >
            {stats.map((stat) => (
              <StatCounter key={stat.label} {...stat} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Philosophy;
