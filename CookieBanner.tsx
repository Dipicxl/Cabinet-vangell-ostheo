import { useState, useEffect } from 'react';
import Link from 'next/link';

const STORAGE_KEY = 'cookieConsent';

/**
 * Bandeau de cookies simple conforme aux recommandations de la CNIL et du RGPD.
 * Il propose l’acceptation ou le refus de tous les cookies non essentiels.
 */
export default function CookieBanner() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const consent = window.localStorage.getItem(STORAGE_KEY);
    if (!consent) {
      setVisible(true);
    }
  }, []);

  const handleConsent = (choice: 'accepted' | 'rejected') => {
    window.localStorage.setItem(STORAGE_KEY, choice);
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 bg-primary-dark text-secondary p-4 shadow-lg">
      <div className="mx-auto flex max-w-7xl flex-col items-start space-y-2 md:flex-row md:items-center md:justify-between md:space-y-0">
        <p className="text-sm">
          Ce site utilise des cookies pour améliorer votre expérience et mesurer l’audience. Conformément à la CNIL, vous pouvez
          accepter ou refuser les cookies non essentiels. Pour en savoir plus, consultez notre{' '}
          <Link href="/politique-de-confidentialite" className="underline hover:text-accent-light">
            politique de confidentialité
          </Link>
          .
        </p>
        <div className="flex space-x-2">
          <button
            onClick={() => handleConsent('rejected')}
            className="rounded-md border border-secondary px-3 py-1 text-sm text-secondary hover:bg-secondary hover:text-primary-dark"
          >
            Refuser
          </button>
          <button
            onClick={() => handleConsent('accepted')}
            className="rounded-md bg-accent px-3 py-1 text-sm font-semibold text-primary-dark hover:bg-accent-light"
          >
            Accepter
          </button>
        </div>
      </div>
    </div>
  );
}