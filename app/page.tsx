import Hero from '@/components/hero';
import Profil from '@/components/profil';
import Projekt from '@/components/projekt';
import Werdegang from '@/components/werdegang';
import Kompetenzen from '@/components/kompetenzen';
import Kontakt from '@/components/kontakt';
import { site, skillGroups } from '@/lib/data';

const personSchema = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: site.name,
  jobTitle: 'Fullstack-Entwickler',
  email: `mailto:${site.email}`,
  url: site.url,
  image: `${site.url}/portrait.jpg`,
  address: {
    '@type': 'PostalAddress',
    addressLocality: site.location,
    addressCountry: 'DE',
  },
  sameAs: [site.github, site.linkedin],
  knowsAbout: skillGroups.flatMap((group) => group.skills),
};

export default function Home() {
  return (
    <>
      <script
        type='application/ld+json'
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
      />
      <Hero />
      <Profil />
      <Projekt />
      <Werdegang />
      <Kompetenzen />
      <Kontakt />
    </>
  );
}
