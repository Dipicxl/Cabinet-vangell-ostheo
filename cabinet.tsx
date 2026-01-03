iimport Head from 'next/head';
import Image from 'next/image';

/**
 * Page présentant l’ostéopathe et le cabinet.
 */
export default function CabinetPage() {
  return (
    <>
      <Head>
        <title>Le cabinet – Ostéopathe VANGELL</title>
        <meta
          name="description"
          content="Découvrez Philippe Vangell, ostéopathe D.O. depuis 16 ans et ses cabinets à Villers‑Bocage et Évrecy. Approche globale, formation et philosophie de soins."
        />
      </Head>
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <h1 className="mb-6 text-3xl font-heading font-semibold text-primary-dark">Le cabinet</h1>
        <div className="grid gap-8 md:grid-cols-2 items-start">
          <div>
            <h2 className="text-2xl font-heading font-semibold text-primary-dark mb-3">Votre ostéopathe</h2>
            <p className="mb-4 text-muted leading-relaxed">
              Philippe Vangell est ostéopathe exclusif, diplômé en ostéopathie (D.O.) après cinq années de formation au sein d’un établissement agréé et également une maîtrise en sciences du sport, mention entraînement et performance motrice. Il
              poursuit régulièrement des formations complémentaires afin de perfectionner ses connaissances et ses techniques. Passionné par
              l’anatomie et le mouvement, il propose une approche globale et individualisée fondée sur l’écoute et l’empathie.
            </p>
            <p className="mb-4 text-muted leading-relaxed">
              Au quotidien, Philippe accueille les patients de tous âges : nourrissons, enfants, adultes, sportifs, femmes enceintes et seniors. Chaque
              consultation commence par un bilan complet permettant d’identifier les restrictions et d’adapter les techniques manuelles à votre
              situation. Le but est de restaurer la mobilité et d’accompagner votre corps dans sa capacité d’auto‑régulation.
            </p>
            <p className="mb-4 text-muted leading-relaxed">
              Spécialisé dans la prise en charge des pathologies discales, il collabore avec le service de neurochirurgie du CHU de Caen afin
              d’assurer un suivi pluridisciplinaire des patients atteints de hernies ou sciatiques. Cette collaboration permet une prise en charge
              coordonnée entre les différents professionnels de santé.
            </p>
            <p className="text-muted leading-relaxed">
              Les deux cabinets, situés à Villers‑Bocage et Évrecy, sont accessibles et équipés d’une table électrique, de supports pédagogiques et
              d’un matériel de soins adapté. Une attention particulière est portée à l’hygiène, à la confidentialité et au confort afin d’offrir
              des consultations de qualité.
            </p>
          </div>
          <div className="relative h-64 w-full md:h-auto">
            <Image
              src="/images/about.jpg"
              alt="Intérieur du cabinet d’ostéopathie"
              fill
              className="rounded-lg object-cover shadow-lg"
            />
          </div>
        </div>
      </section>
    </>
  );
}
