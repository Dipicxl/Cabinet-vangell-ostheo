import Head from 'next/head';

/**
 * Article sur l’ostéopathie périnatale.
 */
export default function OsteopathiePerinatale() {
  return (
    <>
      <Head>
        <title>Ostéopathie périnatale : accompagner la grossesse et le post‑partum – Blog</title>
        <meta
          name="description"
          content="Découvrez comment l’ostéopathie accompagne les femmes enceintes et jeunes mamans pendant la grossesse et après l’accouchement."
        />
      </Head>
      <article className="mx-auto max-w-3xl px-4 py-16 sm:px-6 lg:px-8 prose prose-slate prose-h1:text-primary-dark prose-a:text-accent">
        <h1>Ostéopathie périnatale : accompagner la grossesse et le post‑partum</h1>
        <p>
          La grossesse est une période de transformations physiques majeures. Le corps de la femme s’adapte pour accueillir et
          porter un enfant, ce qui peut entraîner des tensions, des douleurs lombaires, des sciatiques ou encore des troubles du
          sommeil. L’ostéopathie périnatale propose une approche douce et adaptée pour accompagner ces changements et favoriser le
          bien‑être de la future maman.
        </p>
        <h2>Pendant la grossesse</h2>
        <p>
          Au fil des mois, la croissance de l’utérus modifie la posture et accentue les courbures lombaires. Un travail ostéopathique
          peut permettre de relâcher les tensions musculaires et ligamentaires afin de favoriser un meilleur équilibre. Les séances
          se déroulent avec précaution et respectent les contre‑indications liées à la grossesse. Elles visent notamment à réduire
          les douleurs du dos, à améliorer la respiration et à améliorer la mobilité du bassin en prévision de l’accouchement.
        </p>
        <h2>Après l’accouchement</h2>
        <p>
          Le corps doit retrouver progressivement son état antérieur après la naissance. Le post‑partum est souvent marqué par une
          fatigue intense, des tensions au niveau du bassin et des épaules liées au portage du nouveau‑né. L’ostéopathie aide à
          rééquilibrer les structures sollicitées et à améliorer la récupération. Elle peut également intervenir pour accompagner
          l’allaitement en libérant les tensions thoraciques.
        </p>
        <h2>Prise en charge des nourrissons</h2>
        <p>
          L’ostéopathie s’adresse aussi aux bébés. Les contraintes intra‑utérines ou lors de l’accouchement peuvent provoquer de
          petites dysfonctions, parfois responsables de coliques, de difficultés de succion ou de torticolis musculaire congénital.
          Le traitement repose sur des techniques très adaptés visant à redonner de la mobilité aux structures crâniennes et
          vertébrales.
          </p>
        <p className="italic text-muted">
          Cet article est informatif et ne constitue pas un avis médical. Les séances d’ostéopathie ne se substituent pas au suivi
          obstétrical, pédiatrique ou médical.
        </p>
      </article>
    </>
  );
}
