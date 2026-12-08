import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { AnimatedSection } from '@/app/components/AnimatedSection';
import { ContactForm } from '@/app/components/ContactForm';
import { ContactLinks } from '@/app/components/ContactLinks';
import { WORK_OFFERS } from '@/lib/contact-options';
import { absoluteUrl, personId, site } from '@/lib/site';

const title = 'Contact';
const description =
  'Get in touch about advisory work, contract or consulting engagements, senior engineering roles, or open-source collaborations. Replies within two business days.';

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: '/contact' },
  openGraph: {
    title: `${title} | ${site.shortName}`,
    description,
    url: absoluteUrl('/contact'),
    type: 'website',
    images: [
      {
        url: site.ogImage,
        width: site.ogImageWidth,
        height: site.ogImageHeight,
        alt: `Contact ${site.name}`,
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: `${title} | ${site.shortName}`,
    description,
    images: [site.ogImage],
  },
};

const contactJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'ContactPage',
  name: `Contact ${site.name}`,
  description,
  url: absoluteUrl('/contact'),
  mainEntity: { '@id': personId },
  inLanguage: 'en-US',
};

export default function ContactPage() {
  return (
    <main className="py-20">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(contactJsonLd) }}
      />
      <div className="mx-auto max-w-4xl px-6">
        <AnimatedSection>
          <Link
            href="/"
            className="mb-12 inline-flex items-center text-sm text-muted-foreground transition-colors hover:text-foreground"
          >
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to home
          </Link>

          <div className="max-w-3xl">
            <h1 className="mb-4 text-4xl font-medium md:text-5xl">Let&apos;s talk</h1>
            <p className="text-xl leading-relaxed text-muted-foreground">
              Have a project, a role, or an idea worth exploring? Tell me what you&apos;re working
              on and where you need help.
            </p>
          </div>
        </AnimatedSection>

        <AnimatedSection delay={0.1}>
          <section className="mt-16" aria-labelledby="open-to">
            <h2
              id="open-to"
              className="mb-6 text-sm font-medium uppercase tracking-widest text-foreground/50"
            >
              What I&apos;m open to
            </h2>
            <div className="grid gap-4 sm:grid-cols-2">
              {WORK_OFFERS.map((offer) => (
                <div key={offer.title} className="rounded-2xl border border-border/60 bg-card p-5">
                  <h3 className="mb-2 font-medium">{offer.title}</h3>
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {offer.description}
                  </p>
                </div>
              ))}
            </div>
          </section>
        </AnimatedSection>

        <AnimatedSection delay={0.2}>
          <div className="mt-16 grid gap-12 border-t border-border/40 pt-16 md:grid-cols-2">
            <div>
              <h2 className="mb-4 text-2xl font-medium">Prefer a direct line?</h2>
              <p className="mb-8 text-sm leading-relaxed text-muted-foreground">
                Email is best for detailed context. GitHub and LinkedIn work too. Based in{' '}
                {site.location.label}. I usually reply within two business days.
              </p>
              <ContactLinks />
            </div>

            <div>
              <h2 className="mb-4 text-2xl font-medium">Send a message</h2>
              <ContactForm />
            </div>
          </div>
        </AnimatedSection>
      </div>
    </main>
  );
}
