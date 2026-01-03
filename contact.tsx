import Head from 'next/head';
import { useState } from 'react';

/**
 * Page de contact et d’informations pratiques. Elle liste les deux adresses du cabinet,
 * les horaires et propose un formulaire de contact par mail.
 */
export default function ContactPage() {
  const [nom, setNom] = useState('');
  const [email, setEmail] = useState('');
  const [telephone, setTelephone] = useState('');
  const [message, setMessage] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const body = `Nom: ${nom}\nEmail: ${email}\nTéléphone: ${telephone}\n\nMessage: ${message}`;
    const mailto = `mailto:gws@gmx.fr?subject=Contact%20depuis%20le%20site&body=${encodeURIComponent(body)}`;
    window.location.href = mailto;
  };

  return (
    <>
      <Head>
        <title>Contact – Ostéopathe VANGELL</title>
        <meta
          name="description"
          content="Toutes les informations pour contacter le Cabinet d’ostéopathie VANGELL : adresses à Villers‑Bocage et Évrecy, horaires, téléphone, email et formulaire."
        />
      </Head>
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <h1 className="mb-6 text-3xl font-heading font-semibold text-primary-dark">Contact & informations pratiques</h1>
        <div className="grid gap-8 md:grid-cols-2">
          <div>
            <h2 className="mb-3 text-2xl font-heading font-semibold text-primary-dark">Nos cabinets</h2>
            <p className="mb-4 text-muted">
              <strong>Cabinet 1 :</strong> 48 rue Georges Clemenceau, 14310 Villers‑Bocage
              <br />
              <a
                href="https://www.google.com/maps/search/?api=1&query=48+rue+Georges+Clemenceau+14310+Villers+Bocage"
                target="_blank"
                rel="noopener noreferrer"
                className="text-accent hover:underline"
              >
                Voir sur Google Maps
              </a>
            </p>
            <p className="mb-4 text-muted">
              <strong>Cabinet 2 :</strong> ZAC la Croix Boucher, 8 rue Saint‑Aubin‑des‑Champs, 14210 Évrecy
              <br />
              <a
                href="https://www.google.com/maps/search/?api=1&query=8+rue+Saint+Aubin+des+Champs+14210+Evrecy"
                target="_blank"
                rel="noopener noreferrer"
                className="text-accent hover:underline"
              >
                Voir sur Google Maps
              </a>
            </p>
            <h2 className="mb-3 text-2xl font-heading font-semibold text-primary-dark">Horaires</h2>
            <p className="mb-2 text-muted">Lundi – Vendredi : 9h00 – 20h00</p>
            <p className="mb-2 text-muted">Samedi : 9h00 – 13h00</p>
            <p className="mb-2 text-muted">Dimanche : fermé</p>
            <p className="mb-2 text-muted">Urgence : composez le 112 ou contactez un service médical d’urgence.</p>
            <h2 className="mt-6 mb-3 text-2xl font-heading font-semibold text-primary-dark">Coordonnées</h2>
            <p className="mb-2 text-muted">Tél : <a href="tel:+33231969795" className="hover:underline">02 31 96 97 95</a></p>
            <p className="mb-2 text-muted">Email : <a href="mailto:gws@gmx.fr" className="hover:underline">gws@gmx.fr</a></p>
          </div>
          <div>
            <h2 className="mb-3 text-2xl font-heading font-semibold text-primary-dark">Formulaire de contact</h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label htmlFor="nom" className="block text-sm font-medium text-primary-dark">
                  Nom
                </label>
                <input
                  id="nom"
                  type="text"
                  required
                  value={nom}
                  onChange={(e) => setNom(e.target.value)}
                  className="mt-1 block w-full rounded-md border border-accent-light bg-secondary p-2 text-primary-dark focus:border-accent focus:ring-0"
                />
              </div>
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-primary-dark">
                  Email
                </label>
                <input
                  id="email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="mt-1 block w-full rounded-md border border-accent-light bg-secondary p-2 text-primary-dark focus:border-accent focus:ring-0"
                />
              </div>
              <div>
                <label htmlFor="telephone" className="block text-sm font-medium text-primary-dark">
                  Téléphone (facultatif)
                </label>
                <input
                  id="telephone"
                  type="tel"
                  value={telephone}
                  onChange={(e) => setTelephone(e.target.value)}
                  className="mt-1 block w-full rounded-md border border-accent-light bg-secondary p-2 text-primary-dark focus:border-accent focus:ring-0"
                />
              </div>
              <div>
                <label htmlFor="message" className="block text-sm font-medium text-primary-dark">
                  Message
                </label>
                <textarea
                  id="message"
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  rows={4}
                  className="mt-1 block w-full rounded-md border border-accent-light bg-secondary p-2 text-primary-dark focus:border-accent focus:ring-0"
                />
              </div>
              <button
                type="submit"
                className="rounded-md bg-accent px-4 py-2 text-sm font-semibold text-primary-dark hover:bg-accent-light"
              >
                Envoyer
              </button>
            </form>
          </div>
        </div>
      </section>
    </>
  );
}