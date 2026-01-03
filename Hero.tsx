import Image from 'next/image';
import Link from 'next/link';

/**
 * Composant de bannière principale pour la page d’accueil.
 */
export default function Hero() {
  return (
    <section className="relative isolate overflow-hidden bg-secondary">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 items-center gap-8">
        <div className="order-2 md:order-1">
          <h1 className="text-3xl md:text-4xl font-heading font-semibold text-primary-dark mb-4">
            Ostéopathie pour tous en Normandie
          </h1>
          <p className="mb-6 text-muted">
            Le Cabinet d’ostéopathie VANGELL (Philippe Vangell, D.O., titulaire d’une maîtrise en sciences du sport mention
            entraînement et performance motrice) vous accueille à Villers‑Bocage et Évrecy pour une prise en charge
            précise, personnalisée et efficace. Adultes, enfants, sportifs et femmes enceintes : chacun bénéficie d’un
            accompagnement adapté, en concertation avec les professionnels de santé, notamment dans le cadre des
            pathologies discales en collaboration avec le service de neurochirurgie du CHU de Caen.
          </p>
          <div className="flex space-x-4">
            <Link
              href="https://www.doctolib.fr"
              target="_blank"
              className="rounded-md bg-accent px-5 py-3 text-sm font-semibold text-primary-dark hover:bg-accent-light"
            >
              Prendre rendez‑vous
            </Link>
            <Link
              href="#services"
              className="rounded-md border border-accent px-5 py-3 text-sm font-semibold text-accent hover:bg-accent hover:text-primary-dark"
            >
              Nos services
            </Link>
          </div>
        </div>
        <div className="order-1 md:order-2">
          <Image
            src="/images/hero.jpg"
            alt="Salle de soin d’ostéopathie"
            width={800}
            height={600}
            priority
            className="rounded-lg shadow-lg w-full h-auto object-cover"
          />
        </div>
      </div>
    </section>
  );
}
