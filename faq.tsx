import Head from 'next/head';

/**
 * Page FAQ avec 10 questions/réponses courantes sur l’ostéopathie.
 */
export default function FAQPage() {
  const faqs = [
    {
      question: 'Qu’est‑ce que l’ostéopathie ?',
      answer:
        'L’ostéopathie est une thérapie manuelle visant à restaurer la mobilité des tissus et à améliorer l’équilibre global du corps. Elle repose sur des techniques précise et spécifique adaptées à chacun.',
    },
    {
      question: 'Faut‑il une prescription médicale pour consulter un ostéopathe ?',
      answer:
        'Non, l’ostéopathie est une pratique de première intention en France : vous pouvez consulter sans ordonnance. En cas de doute sur la gravité de vos symptômes, demandez conseil à votre médecin.',
    },
    {
      question: 'Les séances sont‑elles remboursées ?',
      answer:
        'Les consultations d’ostéopathie ne sont pas prises en charge par la Sécurité Sociale. De nombreuses mutuelles remboursent toutefois tout ou partie des honoraires ; renseignez‑vous auprès de votre complémentaire santé.',
    },
    {
      question: 'Combien de temps dure une séance ?',
      answer:
        'Une séance dure environ 30 minutes. La durée peut varier en fonction de votre motif de consultation et de l’évaluation réalisée par l’ostéopathe.',
    },
    {
      question: 'L’ostéopathie est‑elle douloureuse ?',
      answer:
        'Les techniques employées sont spécifique et adaptées à votre sensibilité. Il est possible de ressentir quelques douleurs passagères ou une fatigue après la séance, mais celles‑ci disparaissent généralement rapidement.',
    },
    {
      question: 'Combien de séances sont nécessaires ?',
      answer:
        'Le nombre de séances dépend de votre situation. Votre ostéopathe vous proposera un suivi adapté en fonction de vos besoins. Aucune promesse de résultat ne peut être faite et les séances ne remplacent pas un suivi médical.',
    },
    {
      question: 'Puis‑je consulter pendant ma grossesse ?',
      answer:
        'Oui, l’ostéopathie périnatale s’adresse aux femmes enceintes à partir du second trimestre. Les techniques utilisées sont spécifiques et adaptées pour soulager les tensions et préparer à l’accouchement.',
    },
    {
      question: 'Les nourrissons peuvent‑ils être suivis ?',
      answer:
        'Oui, l’ostéopathie peut accompagner les nourrissons pour des troubles fonctionnels légers (coliques, torticolis musculaire congénital). Les techniques utilisées sont très adaptés.',
    },
    {
      question: 'Quelle est la différence entre ostéopathie et kinésithérapie ?',
      answer:
        'La kinésithérapie, prescrite par un médecin, vise la rééducation d’une fonction ou d’un membre. L’ostéopathie est une discipline de première intention centrée sur la mobilité globale du corps. Les deux pratiques sont complémentaires et peuvent être associées dans un parcours de soins.',
    },
    {
      question: 'Quelles sont les contre‑indications ?',
      answer:
        'Certaines situations nécessitent de consulter en premier lieu un médecin (fièvre, traumatisme, fracture,…). L’ostéopathe adapte ses techniques et peut refuser ou différer une prise en charge lorsqu’une consultation médicale est prioritaire.',
    },
  ];

  // Construction du schema FAQ pour le SEO (JSON‑LD)
  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer,
      },
    })),
  };

  return (
    <>
      <Head>
        <title>FAQ – Ostéopathe VANGELL</title>
        <meta name="description" content="Questions fréquentes sur l’ostéopathie, ses indications, sa durée, son déroulement et ses limites." />
        <script
          type="application/ld+json"
          // eslint-disable-next-line react/no-danger
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
        />
      </Head>
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <h1 className="mb-6 text-3xl font-heading font-semibold text-primary-dark">Questions fréquentes</h1>
        <div className="space-y-6">
          {faqs.map((faq, index) => (
            <details key={index} className="rounded-lg border border-accent-light bg-secondary p-4">
              <summary className="cursor-pointer text-lg font-heading text-primary-dark">{faq.question}</summary>
              <p className="mt-2 text-muted leading-relaxed">{faq.answer}</p>
            </details>
          ))}
        </div>
      </section>
    </>
  );
}
