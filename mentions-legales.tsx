import Head from 'next/head';

/**
 * Page des mentions légales. Elle contient les informations obligatoires sur l’éditeur du site et l’hébergeur.
 */
export default function MentionsLegales() {
  return (
    <>
      <Head>
        <title>Mentions légales – Cabinet d’ostéopathie VANGELL</title>
        <meta name="robots" content="noindex" />
      </Head>
      <section className="mx-auto max-w-3xl px-4 py-16 sm:px-6 lg:px-8 prose prose-slate">
        <h1>Mentions légales</h1>
        <h2>Éditeur du site</h2>
        <p>
          Le présent site est édité par Philippe Vangell, ostéopathe D.O., immatriculé auprès de l’Agence Régionale de Santé sous le
          numéro ADELI. <br />
          Adresse : 48 rue Georges Clemenceau, 14310 Villers‑Bocage, France. <br />
          Email : <a href="mailto:gws@gmx.fr">gws@gmx.fr</a>. <br />
          Téléphone : <a href="tel:+33231969795">02 31 96 97 95</a>.
        </p>
        <h2>Responsable de la publication</h2>
        <p>Philippe Vangell.</p>
        <h2>Hébergement</h2>
        <p>
          Le site est hébergé par une société spécialisée. Les informations complètes (raison sociale, adresse, numéro de téléphone)
          seront fournies sur demande. Veuillez utiliser le formulaire de contact pour toute requête relative à l’hébergement.
        </p>
        <h2>Propriété intellectuelle</h2>
        <p>
          L’ensemble du contenu présent sur ce site (textes, images, logos, icônes, etc.) est la propriété exclusive de Philippe
          Vangell ou fait l’objet d’une licence d’utilisation. Toute reproduction, représentation, modification, publication ou
          adaptation est interdite sans autorisation préalable écrite.
        </p>
        <h2>Limitations de responsabilité</h2>
        <p>
          Les informations fournies sur ce site sont données à titre indicatif et ne sauraient remplacer un avis médical. Malgré
          l’attention portée à leur exactitude, elles peuvent comporter des erreurs ou des omissions. Philippe Vangell ne pourra
          être tenu responsable de l’utilisation qui pourrait en être faite ni de tout préjudice direct ou indirect pouvant en
          résulter.
        </p>
        <h2>Loi applicable</h2>
        <p>
          Le présent site est soumis au droit français. Tout litige éventuel se rapportant à son utilisation sera de la compétence
          exclusive des tribunaux français.
        </p>
      </section>
    </>
  );
}