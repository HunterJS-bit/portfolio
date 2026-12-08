import { About } from '@/app/components/AboutSection';
import { Contact } from '@/app/components/Contact';
import { LatestPostsSection } from './components/LatestPostsSection';
import { absoluteUrl, personId, site } from '@/lib/site';

const profileJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'ProfilePage',
  name: `${site.name} — ${site.jobTitle}`,
  description: site.description,
  url: site.url,
  mainEntity: { '@id': personId },
  inLanguage: 'en-US',
  isPartOf: { '@id': absoluteUrl('/#website') },
};

export default function Home() {
  return (
    <main className="flex flex-col gap-20 py-20">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(profileJsonLd) }}
      />
      <About />
      <LatestPostsSection delay={0.2} />
      <Contact />
    </main>
  );
}
