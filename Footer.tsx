import Link from 'next/link';

/**
 * Pied de page avec informations de contact, adresse et liens légaux.
 */
export default function Footer() {
  return (
    <footer className="bg-primary-dark text-secondary text-sm py-8">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-3 gap-8">
        <div>
          <h3 className="mb-2 font-heading text-lg text-secondary">Contact</h3>
          <p>
            Philippe Vangell, Ostéopathe D.O.
            <br />
            Cabinet 1 : 48 rue Georges Clemenceau, 14310 Villers‑Bocage
            <br />
            Cabinet 2 : ZAC la Croix Boucher, 8 rue Saint‑Aubin‑des‑Champs, 14210 Évrecy
          </p>
          <p className="mt-2">
            Tél : <a href="tel:+33231969795" className="hover:underline">02 31 96 97 95</a>
            <br />
            E‑mail : <a href="mailto:gws@gmx.fr" className="hover:underline">gws@gmx.fr</a>
          </p>
        </div>
        <div>
          <h3 className="mb-2 font-heading text-lg text-secondary">Horaires</h3>
          <p>
            Lundi – Vendredi : 9h00 – 19h00
            <br />
            Samedi : 10h00 – 13h00
            <br />
            Dimanche : fermé
          </p>
        </div>
        <div>
          <h3 className="mb-2 font-heading text-lg text-secondary">Liens utiles</h3>
          <ul>
            <li>
              <Link href="/mentions-legales" className="hover:underline">
                Mentions légales
              </Link>
            </li>
            <li>
              <Link href="/politique-de-confidentialite" className="hover:underline">
                Politique de confidentialité
              </Link>
            </li>
            <li>
              <Link href="/contact" className="hover:underline">
                Contact & plan d’accès
              </Link>
            </li>
          </ul>
          <p className="mt-4 text-xs text-muted">
            © {new Date().getFullYear()} Cabinet d’ostéopathie VANGELL. Tous droits réservés.
          </p>
        </div>
      </div>
    </footer>
  );
}