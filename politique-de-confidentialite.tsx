import Head from 'next/head';

/**
 * Politique de confidentialité et de cookies conformément au RGPD et aux recommandations de la CNIL.
 */
export default function PolitiqueDeConfidentialite() {
  return (
    <>
      <Head>
        <title>Politique de confidentialité – Cabinet d’ostéopathie VANGELL</title>
        <meta name="robots" content="noindex" />
      </Head>
      <section className="mx-auto max-w-3xl px-4 py-16 sm:px-6 lg:px-8 prose prose-slate">
        <h1>Politique de confidentialité et gestion des cookies</h1>
        <p>
          Cette politique explique comment nous collectons, utilisons et protégeons vos données personnelles lorsque vous utilisez ce
          site. Elle décrit également la manière dont nous utilisons les cookies et les options qui s’offrent à vous.
        </p>
        <h2>Collecte et utilisation des données</h2>
        <p>
          Les seules données personnelles collectées sur ce site sont celles que vous nous fournissez volontairement via le
          formulaire de contact (nom, email, téléphone, message). Ces informations sont utilisées pour répondre à votre demande
          et ne sont conservées que le temps nécessaire au traitement. Vos données ne sont ni cédées ni vendues à des tiers.
        </p>
        <p>
          Lorsque vous prenez rendez‑vous via Doctolib, vous êtes redirigé vers leur plateforme. Les données saisies sur
          Doctolib sont gérées par Doctolib conformément à leur propre politique de confidentialité.
        </p>
        <h2>Vos droits</h2>
        <p>
          Conformément au règlement général sur la protection des données (RGPD), vous disposez d’un droit d’accès, de rectification
          et de suppression de vos données personnelles. Vous pouvez exercer ce droit en nous contactant par email à
          <a href="mailto:gws@gmx.fr">gws@gmx.fr</a>.
        </p>
        <h2>Cookies</h2>
        <p>
          Un cookie est un petit fichier déposé sur votre appareil lorsque vous consultez ce site. Certains cookies sont
          strictement nécessaires au fonctionnement du site (par exemple pour mémoriser vos choix de cookies) et ne nécessitent pas
          votre consentement. D’autres cookies, destinés à la mesure d’audience, ne sont déposés qu’avec votre accord explicite.
        </p>
        <h3>Consentement libre et éclairé</h3>
        <p>
          Selon les recommandations de la CNIL, votre consentement doit être libre, éclairé et univoque. Cela signifie que vous
          devez être informé du type de cookies et de leur finalité avant de donner votre accord, et que ce consentement doit
          résulter d’une action positive (par exemple en cliquant sur « Accepter » dans le bandeau de cookies). Les pré‑cases
          cochées ou la simple poursuite de la navigation ne constituent pas un consentement valable【121709357896393†L213-L254】.
        </p>
        <h3>Refus et retrait du consentement</h3>
        <p>
          Vous avez la possibilité de refuser tous les cookies non essentiels en cliquant sur « Refuser » dans le bandeau. Vous
          pouvez également revenir sur votre choix à tout moment en effaçant les cookies de votre navigateur. Le refus des cookies
          n’entrave pas la navigation sur ce site. Les cookies strictement nécessaires sont exemptés de consentement et ont une
          durée de vie limitée【121709357896393†L274-L320】.
        </p>
        <h3>Preuve du consentement</h3>
        <p>
          Conformément aux obligations de la CNIL, la preuve du consentement doit pouvoir être apportée sur demande. Nous conservons
          l’information de consentement dans le stockage local de votre navigateur. Vous pouvez supprimer ces informations via les
          paramètres de votre navigateur à tout moment【121709357896393†L260-L266】.
        </p>
        <h2>Contact</h2>
        <p>
          Pour toute question relative à cette politique ou à vos données, contactez‑nous à l’adresse : <a href="mailto:gws@gmx.fr">gws@gmx.fr</a>.
        </p>
      </section>
    </>
  );
}