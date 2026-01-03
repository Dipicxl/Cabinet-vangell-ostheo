import Head from 'next/head';

/**
 * Page décrivant les motifs courants de consultation. Elle se veut informative et ne remplace pas un avis médical.
 */
export default function MotifsPage() {
  const motifs = [
    {
      title: 'Douleurs vertébrales',
      description:
        'Tensions au niveau du dos, du cou ou des lombaires liées au travail, à la posture ou à un faux mouvement. L’ostéopathie aide à améliorer la mobilité et à soulager les restrictions sans se substituer à un diagnostic médical.',
    },
    {
      title: 'Troubles digestifs',
      description:
        'Sensation d’inconfort abdominal, ballonnements ou transit irrégulier : certaines techniques peuvent contribuer à relâcher les tensions viscérales. Consultez néanmoins votre médecin en cas de symptômes persistants.',
    },
    {
      title: 'Stress et fatigue',
      description:
        'Les techniques ostéopathiques peuvent participer à la détente générale et réduire les tensions musculaires liées au stress ou au surmenage.',
    },
    {
      title: 'Préparation et récupération sportives',
      description:
        'Optimisation des performances, amélioration de la récupération après l’effort et prévention des blessures grâce à un travail ciblé sur la mobilité et l’équilibre musculaire.',
    },
    {
      title: 'Périnatalité',
      description:
        'Accompagnement des femmes enceintes et post‑partum, mais aussi des nourrissons pour favoriser un développement harmonieux après la naissance (coliques, torticolis musculaire congénital).',
    },
    {
      title: 'Maux de tête et mâchoire',
      description:
        'Certaines céphalées ou tensions mandibulaires peuvent être soulagées par un travail doux sur les structures crâniennes et cervicales. En cas de douleur intense, consultez un médecin.',
    },
  ];

  return (
    <>
      <Head>
        <title>Motifs de consultation – Ostéopathe Caen</title>
        <meta
          name="description"
          content="Découvrez les motifs courants pour lesquels consulter votre ostéopathe à Caen : douleurs vertébrales, stress, troubles digestifs…"
        />
      </Head>
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <h1 className="mb-6 text-3xl font-heading font-semibold text-primary-dark">Motifs de consultation</h1>
        <p className="mb-8 text-muted leading-relaxed">
          L’ostéopathie est une approche complémentaire qui vise à restaurer la mobilité des tissus. Voici quelques situations où une
          consultation peut être envisagée. Les informations ci‑dessous sont données à titre indicatif et ne constituent pas une
          promesse de guérison. Elles ne remplacent pas un avis médical.
        </p>
        <div className="space-y-6">
          {motifs.map((item) => (
            <div key={item.title} className="rounded-lg border border-accent-light bg-secondary p-4 shadow-sm">
              <h2 className="mb-2 text-xl font-heading font-semibold text-primary-dark">{item.title}</h2>
              <p className="text-muted leading-relaxed">{item.description}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}