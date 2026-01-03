# Cabinet d’ostéopathie VANGELL – Philippe Vangell, Ostéopathe D.O.

Ce dépôt contient l’intégralité du code source du site web du **Cabinet d’ostéopathie VANGELL**. Le site a été développé
avec [Next.js](https://nextjs.org/) et [Tailwind CSS](https://tailwindcss.com/) pour garantir des performances
optimales, une accessibilité renforcée et un rendu adaptable sur tous les écrans. Il est prêt à être déployé sur Vercel,
Netlify ou tout autre hébergeur compatible Node.js.

## Installation

Assurez‑vous de disposer de **Node.js** ≥ 18. Une fois dans le répertoire `osteopathie-site` :

```bash
npm install
```

Cette commande installe les dépendances définies dans `package.json` (Next, React, Tailwind, etc.).

## Développement

Pour lancer le serveur de développement avec rechargement à chaud :

```bash
npm run dev
```

Le site sera accessible par défaut sur [http://localhost:3000](http://localhost:3000). Modifiez les fichiers du dossier
`src` pour personnaliser davantage le contenu ou le style.

## Construction et production

Pour générer la version optimisée du site :

```bash
npm run build
npm start
```

La commande `build` compile l’application et génère le dossier `.next` contenant les fichiers de production. La
commande `start` lance le serveur Node.js sur le port 3000 pour servir ces fichiers.

## Déploiement

Vous pouvez déployer le site sur des plates‑formes comme **Vercel** ou **Netlify**. Ces services détectent
automatiquement les projets Next.js et effectuent le build pour vous. Pour un déploiement manuel :

1. Exécutez `npm run build` pour générer le site.
2. Téléversez l’intégralité du dossier `osteopathie-site` (ou le dossier `.next` et `package.json`) sur votre serveur.
3. Installez les dépendances (`npm install`) puis lancez `npm start`.

## Arborescence

Voici un aperçu des fichiers principaux :

```
osteopathie-site/
├── package.json           # Dépendances et scripts
├── next.config.js         # Configuration Next.js (images, locale)
├── tailwind.config.js     # Configuration Tailwind (palette, polices)
├── postcss.config.js      # Configuration PostCSS
├── tsconfig.json          # Configuration TypeScript
├── public/
│   └── images/
│       ├── hero.jpg       # Image d’accueil
│       └── about.jpg      # Image du cabinet
└── src/
    ├── styles/
    │   └── globals.css     # Import Tailwind et styles globaux
    ├── components/
    │   ├── Header.tsx      # Barre de navigation
    │   ├── Footer.tsx      # Pied de page
    │   ├── Layout.tsx      # Layout global avec bandeau cookies
    │   ├── Hero.tsx        # Section héros de l’accueil
    │   ├── ServiceCard.tsx # Composant de carte pour les services
    │   └── CookieBanner.tsx# Bandeau de consentement cookies
    ├── pages/
    │   ├── _app.tsx        # Injection du layout global
    │   ├── _document.tsx   # Insertion des polices Google
    │   ├── index.tsx       # Page d’accueil
    │   ├── cabinet.tsx     # Page "Le cabinet"
    │   ├── consultations.tsx # Page des consultations
    │   ├── motifs.tsx      # Motifs de consultation
    │   ├── contact.tsx     # Coordonnées et formulaire
    │   ├── faq.tsx         # Questions fréquentes
    │   ├── mentions-legales.tsx # Mentions légales
    │   ├── politique-de-confidentialite.tsx # Politique RGPD
    │   └── blog/
    │       ├── index.tsx   # Liste des articles
    │       ├── osteopathie-sportifs.tsx # Article 1
    │       ├── osteopathie-perinatale.tsx # Article 2
    │       └── douleurs-discales-et-osteopathie.tsx # Article 3
    └──
```

## Checklist finale

- [x] **SEO local** : titres optimisés, description localisée, balisage
  Schema.org `Physician` et `FAQPage`, mots‑clés régionaux (Villers‑Bocage, Évrecy, Caen).
- [x] **RGPD** : bandeau cookies conforme (acceptation/refus explicite), politique de confidentialité détaillant le
  consentement libre, éclairé et révocable【121709357896393†L213-L254】【121709357896393†L274-L320】.
- [x] **Performances** : utilisation d’images optimisées, mise en place de Tailwind pour un CSS minimal,
  chargement prioritaire des images importantes.
- [x] **Accessibilité** : structure sémantique (titres Hn), contrastes de couleurs respectant les bonnes pratiques,
  navigation clavier possible, textes alternatifs pour les images.
- [x] **Contenus** : aucune promesse de guérison, ton informatif et rassurant, conformité aux règles de
  communication des professions de santé (messages loyaux et honnêtes【157780003447612†L195-L225】).

---

Ce site est fourni à titre de base. Libre à vous d’enrichir les contenus, d’ajouter de nouvelles pages ou de personnaliser
encore davantage la charte graphique.