import { useEffect, useRef, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { animate, createScope, stagger } from 'animejs';

const navLinks = [
  { href: '#lineup', label: 'Lineup' },
  { href: '#philosophy', label: 'Philosophy' },
  { href: '#contact', label: 'Contact' },
];

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 24);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const root = menuRef.current;
    if (!isMenuOpen || !root) return;

    const scope = createScope({ root }).add(() => {
      animate(root.querySelectorAll('[data-menu-item]'), {
        opacity: [0, 1],
        translateY: [24, 0],
        delay: stagger(70),
        duration: 500,
        ease: 'outExpo',
      });
    });

    return () => scope.revert();
  }, [isMenuOpen]);

  const handleNavClick = () => setIsMenuOpen(false);

  return (
    <header
      className={`fixed top-0 z-50 w-full transition-colors duration-300 ${
        isScrolled || isMenuOpen
          ? 'border-b border-ink-600 bg-ink-900/90 backdrop-blur-md'
          : 'border-b border-transparent bg-transparent'
      }`}
    >
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6 lg:px-10">
        <a href="#home" className="flex items-center gap-2.5" aria-label="Urban Grind home">
          <svg width="22" height="22" viewBox="0 0 100 100" aria-hidden="true">
            <path d="M20 78 L50 22 L80 78 Z" fill="none" stroke="#CBFF3D" strokeWidth="9" />
          </svg>
          <span className="font-display text-xl tracking-tight text-bone-100">URBAN GRIND</span>
        </a>

        <nav className="hidden items-center gap-10 md:flex">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium uppercase tracking-widest text-bone-400 transition-colors hover:text-volt-500"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-4">
          <a
            href="#contact"
            className="hidden rounded-full bg-volt-500 px-6 py-2.5 text-sm font-bold uppercase tracking-wide text-ink-950 transition-transform hover:scale-105 md:inline-block"
          >
            Book a Drive
          </a>
          <button
            className="p-2 text-bone-100 md:hidden"
            onClick={() => setIsMenuOpen((open) => !open)}
            aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={isMenuOpen}
          >
            {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {isMenuOpen && (
        <div
          ref={menuRef}
          className="flex flex-col gap-2 border-t border-ink-600 bg-ink-900 px-6 py-10 md:hidden"
        >
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              data-menu-item
              onClick={handleNavClick}
              className="font-display text-4xl uppercase tracking-tight text-bone-100 opacity-0"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#contact"
            data-menu-item
            onClick={handleNavClick}
            className="mt-6 inline-block w-fit rounded-full bg-volt-500 px-6 py-3 text-sm font-bold uppercase tracking-wide text-ink-950 opacity-0"
          >
            Book a Drive
          </a>
        </div>
      )}
    </header>
  );
};

export default Header;
