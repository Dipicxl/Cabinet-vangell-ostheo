import { ReactNode } from 'react';
import Header from './Header';
import Footer from './Footer';
import CookieBanner from './CookieBanner';

interface LayoutProps {
  children: ReactNode;
}

/**
 * Layout global pour le site. Il contient l’en‑tête, le pied de page et le bandeau cookies.
 */
export default function Layout({ children }: LayoutProps) {
  return (
    <div className="flex min-h-screen flex-col bg-secondary text-primary-dark">
      <Header />
      <main className="flex-1 overflow-x-hidden">{children}</main>
      <Footer />
      <CookieBanner />
    </div>
  );
}