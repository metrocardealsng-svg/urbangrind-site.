import { useState } from 'react';
import type { FormEvent } from 'react';
import { Mail, MapPin, ArrowRight } from 'lucide-react';
import { useScrollReveal } from '../hooks/useScrollReveal';

const Contact = () => {
  const revealRef = useScrollReveal<HTMLDivElement>({ selector: '[data-reveal]', stagger: 100 });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitted(true);
  };

  return (
    <section id="contact" className="border-t border-ink-600 bg-ink-900 py-28">
      <div ref={revealRef} className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="grid gap-16 lg:grid-cols-2 lg:gap-24">
          <div data-reveal>
            <p className="mb-4 font-mono text-sm uppercase tracking-widest text-volt-500">// Get In Touch</p>
            <h2 className="font-display text-4xl uppercase leading-[0.9] tracking-tight text-bone-100 sm:text-5xl">
              Book a test
              <br />
              drive
            </h2>
            <p className="mt-6 max-w-md text-bone-400">
              Tell us which model you're after and a member of the Urban Grind team will set up a drive
              at your nearest studio.
            </p>

            <div className="mt-10 space-y-6">
              <div className="flex items-start gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-ink-600">
                  <MapPin className="h-5 w-5 text-volt-500" />
                </div>
                <div>
                  <h3 className="font-semibold text-bone-100">Flagship Studio</h3>
                  <p className="text-sm text-bone-400">Victoria Island, Lagos, Nigeria</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-ink-600">
                  <Mail className="h-5 w-5 text-volt-500" />
                </div>
                <div>
                  <h3 className="font-semibold text-bone-100">Email</h3>
                  <p className="text-sm text-bone-400">hello@urbangrind.co</p>
                </div>
              </div>
            </div>
          </div>

          <div data-reveal className="rounded-2xl border border-ink-600 bg-ink-800 p-8 sm:p-10">
            {submitted ? (
              <div className="flex h-full flex-col items-center justify-center py-16 text-center">
                <p className="font-display text-2xl uppercase tracking-tight text-volt-500">
                  Request Sent
                </p>
                <p className="mt-3 max-w-xs text-sm text-bone-400">
                  We'll reach out shortly to confirm your test drive.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="grid gap-6">
                <div>
                  <label htmlFor="name" className="mb-2 block text-xs font-medium uppercase tracking-widest text-bone-400">
                    Name
                  </label>
                  <input
                    id="name"
                    type="text"
                    required
                    className="w-full rounded-lg border border-ink-600 bg-ink-900 px-4 py-3 text-bone-100 outline-none transition-colors focus:border-volt-500"
                  />
                </div>
                <div>
                  <label htmlFor="email" className="mb-2 block text-xs font-medium uppercase tracking-widest text-bone-400">
                    Email
                  </label>
                  <input
                    id="email"
                    type="email"
                    required
                    className="w-full rounded-lg border border-ink-600 bg-ink-900 px-4 py-3 text-bone-100 outline-none transition-colors focus:border-volt-500"
                  />
                </div>
                <div>
                  <label htmlFor="model" className="mb-2 block text-xs font-medium uppercase tracking-widest text-bone-400">
                    Model
                  </label>
                  <select
                    id="model"
                    className="w-full rounded-lg border border-ink-600 bg-ink-900 px-4 py-3 text-bone-100 outline-none transition-colors focus:border-volt-500"
                  >
                    <option>Grind GT</option>
                    <option>Apex RS</option>
                    <option>Terra X</option>
                    <option>Volt One</option>
                  </select>
                </div>
                <div>
                  <label htmlFor="message" className="mb-2 block text-xs font-medium uppercase tracking-widest text-bone-400">
                    Message
                  </label>
                  <textarea
                    id="message"
                    rows={4}
                    className="w-full rounded-lg border border-ink-600 bg-ink-900 px-4 py-3 text-bone-100 outline-none transition-colors focus:border-volt-500"
                  />
                </div>
                <button
                  type="submit"
                  className="group inline-flex items-center justify-center gap-2 rounded-full bg-volt-500 px-7 py-3.5 text-sm font-bold uppercase tracking-wide text-ink-950 transition-transform hover:scale-105"
                >
                  Request a Drive
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
