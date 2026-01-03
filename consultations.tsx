import Head from 'next/head';

/**
 * Page détaillant le déroulement d’une consultation, les tarifs et les publics concernés.
 */
export default function ConsultationsPage() {
  return (
    <>
      <Head>
        <title>Consultations – Ostéopathe VANGELL</title>
        <meta
          name="description"
          content="Informations sur les consultations d’ostéopathie chez Philippe Vangell : publics concernés, déroulement d’une séance, durée et tarif, remboursement."
        />
      </Head>
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <h1 className="mb-6 text-3xl font-heading font-semibold text-primary-dark">Consultations</h1>
        <h2 className="mb-3 text-2xl font-heading font-semibold text-primary-dark">Pour qui ?</h2>
        <p className="mb-4 text-muted leading-relaxed">
          L’ostéopathie s’adresse à tous. Chaque période de la vie peut être accompagnée par des soins adaptés : 
        </p>
        <ul className="mb-6 list-disc pl-6 text-muted leading-relaxed">
          <li>
            <strong>Adultes :</strong> gestion des douleurs musculosquelettiques, des troubles fonctionnels (digestion, stress) et
            amélioration de la mobilité.
          </li>
          <li>
            <strong>Femmes enceintes :</strong> accompagnement durant et après la grossesse pour soulager les tensions liées à l’évolution du corps
            et préparer à l’accouchement.
          </li>
          <li>
            <strong>Nourrissons et enfants :</strong> suivi après l’accouchement, troubles du sommeil ou de la digestion, torticolis
            congénital, accompagnement de la croissance.
          </li>
          <li>
            <strong>Sportifs :</strong> préparation physique, prévention des blessures, optimisation des performances et récupération après
            l’effort. Un accompagnement spécifique est proposé pour les pathologies discales en collaboration avec le service de
            neurochirurgie du CHU de Caen.
          </li>
          <li>
            <strong>Seniors :</strong> maintien de la souplesse, amélioration de l’équilibre et prévention des chutes.
          </li>
        </ul>

        <h2 className="mb-3 text-2xl font-heading font-semibold text-primary-dark">Déroulement d’une séance</h2>
        <p className="mb-4 text-muted leading-relaxed">
          Une consultation dure en moyenne 30 minutes. Lors de la première séance, un entretien détaillé permet de recueillir votre
          histoire médicale et vos attentes. Ensuite, votre ostéopathe réalise un examen postural et des tests spécifiques afin de
          déterminer les zones de restriction ou de tension. Le traitement repose ensuite sur des techniques manuelles adaptées à
          votre morphologie et à votre âge. Chaque séance est individualisée et ne remplace jamais un suivi médical.
        </p>

        <h2 className="mb-3 text-2xl font-heading font-semibold text-primary-dark">Tarifs et remboursement</h2>
        <p className="mb-2 text-muted leading-relaxed">• <strong>Durée :</strong> environ 30 minutes par consultation</p>
        <p className="mb-2 text-muted leading-relaxed">• <strong>Tarif :</strong> 60 € la séance d'osthéopathie </p>
        <p className="mb-4 text-muted leading-relaxed">
          Les consultations d’ostéopathie ne sont pas remboursées par la Sécurité Sociale. En revanche, de nombreuses mutuelles
          prennent en charge une partie des honoraires. Renseignez‑vous auprès de votre complémentaire santé.
        </p>
        <p className="text-muted italic">
          En cas d’urgence médicale ou de douleur aiguë, consultez votre médecin traitant ou composez le 112. L’ostéopathie ne se
          substitue pas à un avis médical.
        </p>
      </section>
    </>
  );
}
