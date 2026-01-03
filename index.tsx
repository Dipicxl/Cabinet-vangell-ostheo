import Head from 'next/head';
import Link from 'next/link';

/**
 * Page listant les articles du blog.
 */
const posts = [
  {
    slug: 'osteopathie-sportifs',
    title: 'Les bienfaits de l’ostéopathie pour les sportifs',
    date: '2025-06-15',
    excerpt:
      'Découvrez comment l’ostéopathie peut participer à la préparation et à la récupération sportives en améliorant la mobilité et en prévenant les blessures.',
  },
  {
    slug: 'osteopathie-perinatale',
    title: 'Ostéopathie périnatale : accompagner la grossesse et le post‑partum',
    date: '2025-07-08',
    excerpt:
      'Pendant et après la grossesse, le corps subit de nombreuses transformations. L’ostéopathie offre un soutien doux pour soulager les tensions et favoriser le bien‑être.',
  },
  {
    slug: 'douleurs-discales-et-osteopathie',
    title: 'Comprendre les douleurs discales et l’accompagnement ostéopathique',
    date: '2025-08-12',
    excerpt:
      'Les douleurs discales, telles que les hernies, peuvent impacter la qualité de vie. Cet article explique le rôle de l’ostéopathie dans la prise en charge pluridisciplinaire.',
  },
];

export default function BlogIndex() {
  return (
    <>
      <Head>
        <title>Blog – Ostéopathe VANGELL</title>
        <meta name="description" content="Articles de conseils et informations sur l’ostéopathie pour tous publics." />
      </Head>
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <h1 className="mb-6 text-3xl font-heading font-semibold text-primary-dark">Blog</h1>
        <p className="mb-8 text-muted leading-relaxed">
          Retrouvez nos articles d’information pour mieux comprendre l’ostéopathie et apprendre à prendre soin de votre corps au
          quotidien. Ces contenus sont fournis à titre informatif et ne remplacent pas un avis médical.
        </p>
        <div className="space-y-8">
          {posts.map((post) => (
            <article key={post.slug} className="rounded-lg border border-accent-light bg-secondary p-4 shadow-sm hover:shadow-md">
              <h2 className="text-xl font-heading font-semibold text-primary-dark mb-2">
                <Link href={`/blog/${post.slug}`}>{post.title}</Link>
              </h2>
              <p className="text-xs text-muted mb-2">{new Date(post.date).toLocaleDateString('fr-FR', { year: 'numeric', month: 'long', day: 'numeric' })}</p>
              <p className="text-muted mb-2">{post.excerpt}</p>
              <Link href={`/blog/${post.slug}`} className="text-sm font-semibold text-accent hover:underline">
                Lire la suite →
              </Link>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}