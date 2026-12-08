import { getProjectById } from '@/lib/projects';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowLeft } from 'lucide-react';
import { AnimatedSection } from '@/app/components/AnimatedSection';
import { Metadata } from 'next';
import { absoluteUrl, personId, site } from '@/lib/site';

interface Props {
  params: Promise<{ id: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const project = await getProjectById(id);

  if (!project) {
    return { title: 'Project Not Found', robots: { index: false, follow: false } };
  }

  const url = `/work/${id}`;
  const description = project.description;

  return {
    title: project.title,
    description,
    alternates: { canonical: url },
    openGraph: {
      title: `${project.title} — ${project.company}`,
      description,
      type: 'article',
      url: absoluteUrl(url),
      siteName: `${site.shortName} — Portfolio`,
      images: [
        {
          url: project.image,
          width: 800,
          height: 800,
          alt: project.title,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: `${project.title} — ${project.company}`,
      description,
      images: [project.image],
    },
  };
}

export default async function ProjectPage({ params }: Props) {
  const { id } = await params;
  const project = await getProjectById(id);

  if (!project) {
    notFound();
  }

  const url = absoluteUrl(`/work/${id}`);

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebPage',
        '@id': `${url}#webpage`,
        name: project.title,
        description: project.description,
        url,
        inLanguage: 'en-US',
        author: { '@id': personId },
        isPartOf: { '@id': absoluteUrl('/#website') },
        mainEntity: {
          '@type': 'CreativeWork',
          name: project.title,
          description: project.longDescription,
          creator: { '@id': personId },
          about: project.company,
          keywords: project.techStack.join(', '),
          image: absoluteUrl(project.image),
        },
      },
      {
        '@type': 'BreadcrumbList',
        '@id': `${url}#breadcrumbs`,
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: 'Home',
            item: site.url,
          },
          {
            '@type': 'ListItem',
            position: 2,
            name: 'Work',
            item: absoluteUrl('/work'),
          },
          {
            '@type': 'ListItem',
            position: 3,
            name: project.title,
            item: url,
          },
        ],
      },
    ],
  };

  return (
    <main className="py-20">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <div className="mx-auto max-w-4xl px-6">
        <AnimatedSection>
          <Link
            href="/work"
            className="group mb-12 inline-flex items-center text-sm text-muted-foreground transition-colors hover:text-foreground"
          >
            <ArrowLeft className="mr-2 h-4 w-4 transition-transform group-hover:-translate-x-1" />
            Back to work
          </Link>

          <div className="mb-12 flex flex-col justify-between gap-8 md:flex-row md:items-end">
            <div>
              <div className="mb-4 flex items-center gap-3 text-sm text-muted-foreground">
                <span className="font-medium text-foreground/80">{project.company}</span>
                <span>•</span>
                <span>{project.year}</span>
              </div>
              <h1 className="text-5xl font-medium tracking-tight text-gradient md:text-6xl">
                {project.title}
              </h1>
            </div>
            <div className="flex flex-col gap-2">
              <span className="text-sm font-medium uppercase tracking-widest text-foreground/50">
                Role
              </span>
              <span className="text-lg">{project.role}</span>
            </div>
          </div>
        </AnimatedSection>

        <AnimatedSection delay={0.1}>
          <div className="relative mb-20 aspect-[16/9] overflow-hidden rounded-2xl border border-border/50 bg-muted">
            <Image
              src={project.image}
              alt={project.title}
              fill
              className="object-cover"
              priority
              sizes="(max-width: 1024px) 100vw, 1024px"
              quality={85}
            />
          </div>
        </AnimatedSection>

        <div className="mb-20 grid gap-16 md:grid-cols-3">
          <div className="space-y-8 md:col-span-2">
            <AnimatedSection delay={0.2}>
              <h2 className="mb-4 text-2xl font-medium">Overview</h2>
              <p className="text-xl leading-relaxed text-muted-foreground">
                {project.longDescription}
              </p>
            </AnimatedSection>

            <AnimatedSection delay={0.3}>
              <h2 className="mb-4 text-2xl font-medium">Outcome</h2>
              <p className="text-xl leading-relaxed text-muted-foreground">{project.outcome}</p>
            </AnimatedSection>
          </div>

          <AnimatedSection delay={0.4} className="space-y-8">
            <div>
              <h3 className="mb-4 text-sm font-medium uppercase tracking-widest text-foreground/50">
                Tech Stack
              </h3>
              <div className="flex flex-wrap gap-2">
                {project.techStack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full border border-border/50 bg-muted px-3 py-1 text-sm"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </AnimatedSection>
        </div>

        <AnimatedSection delay={0.5}>
          <div className="border-t border-border/40 pt-20 text-center">
            <p className="mb-8 text-muted-foreground">Want to see more?</p>
            <Link
              href="/work"
              className="text-3xl font-medium transition-colors hover:text-primary"
            >
              View all projects
            </Link>
          </div>
        </AnimatedSection>
      </div>
    </main>
  );
}
