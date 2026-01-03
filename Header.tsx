import Link from 'next/link';
import { useState } from 'react';

/**
 * En‑tête du site avec navigation principale et bouton de prise de rendez‑vous.
 */
export default function Header() {
  const [open, setOpen] = useState(false);
  const toggleMenu = () => setOpen((o) => !o);

  const navItems = [
    { href: '/', label: 'Accueil' },
    { href: '/cabinet', label: 'Le cabinet' },
    { href: '/consultations', label: 'Consultations' },
    { href: '/motifs', label: 'Motifs' },
    { href: '/faq', label: 'FAQ' },
    { href: '/blog', label: 'Blog' },
    { href: '/contact', label: 'Contact' },
  ];

  return (
    <header className="bg-secondary sticky top-0 z-40 shadow-sm">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        <Link href="/">
          <span className="text-lg font-heading font-semibold text-primary-dark">Cabinet d’ostéopathie VANGELL</span>
        </Link>
        {/* Menu pour les écrans de bureau */}
        <nav className="hidden md:flex space-x-6 items-center">
          {navItems.map((item) => (
            <Link key={item.href} href={item.href} className="text-sm font-medium text-primary-dark hover:text-accent">
              {item.label}
            </Link>
          ))}
          <Link
            href="https://www.doctolib.fr/osteopathe/evrecy/philippe-vangell"
            target="_blank"
            className="ml-4 rounded-md bg-accent px-4 py-2 text-sm font-semibold text-secondary hover:bg-accent-light"
          >
            Prendre rendez‑vous
          </Link>
        </nav>
        {/* Bouton mobile */}
        <button
          className="md:hidden flex items-center p-2 rounded-md text-primary-dark hover:bg-accent-light focus:outline-none"
          onClick={toggleMenu}
          aria-label="Ouvrir le menu"
        >
          <svg
            className="h-6 w-6"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            xmlns="http://www.w3.org/2000/svg"
          >
            {open ? (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M6 18L18 6M6 6l12 12"
              />
            ) : (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 6h16M4 12h16M4 18h16"
              />
            )}
          </svg>
        </button>
      </div>
      {/* Menu mobile */}
      {open && (
        <div className="md:hidden border-t border-accent-light bg-secondary">
          <div className="space-y-1 px-4 py-3">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="block py-2 text-sm font-medium text-primary-dark hover:text-accent"
                onClick={() => setOpen(false)}
              >
                {item.label}
              </Link>
            ))}
            <Link
              href="https://www.doctolib.fr/osteopathe/evrecy/philippe-vangell"
              target="_blank"
              className="block w-full rounded-md bg-accent px-4 py-2 text-center text-sm font-semibold text-secondary hover:bg-accent-light"
            >
              Prendre rendez‑vous
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
