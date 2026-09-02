import { Instagram, Youtube, Twitter } from 'lucide-react';

const footerLinks = [
  { href: '#home', label: 'Home' },
  { href: '#lineup', label: 'Lineup' },
  { href: '#philosophy', label: 'Philosophy' },
  { href: '#contact', label: 'Contact' },
];

const socials = [
  { href: 'https://instagram.com', icon: Instagram, label: 'Instagram' },
  { href: 'https://twitter.com', icon: Twitter, label: 'Twitter' },
  { href: 'https://youtube.com', icon: Youtube, label: 'YouTube' },
];

const Footer = () => {
  return (
    <footer className="border-t border-ink-600 bg-ink-950 pt-16">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="flex flex-col gap-12 border-b border-ink-600 pb-12 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <span className="font-display text-2xl uppercase tracking-tight text-bone-100">
              Urban Grind
            </span>
            <p className="mt-3 max-w-xs text-sm text-bone-400">
              Street-engineered performance vehicles, built for the city that never idles.
            </p>
          </div>

          <nav className="flex flex-wrap gap-x-8 gap-y-3">
            {footerLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm font-medium uppercase tracking-widest text-bone-400 transition-colors hover:text-volt-500"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex gap-3">
            {socials.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.label}
                className="flex h-10 w-10 items-center justify-center rounded-full border border-ink-600 text-bone-400 transition-colors hover:border-volt-500 hover:text-volt-500"
              >
                <social.icon className="h-4 w-4" />
              </a>
            ))}
          </div>
        </div>

        <div className="flex flex-col items-center justify-between gap-4 py-8 text-sm text-bone-600 sm:flex-row">
          <p>© {new Date().getFullYear()} Urban Grind. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="transition-colors hover:text-bone-100">
              Privacy Policy
            </a>
            <a href="#" className="transition-colors hover:text-bone-100">
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
