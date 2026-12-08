import Link from 'next/link';
import { Calendar, Clock, ArrowLeft, ArrowRight, Rss } from 'lucide-react';
import { Pagination } from '../components/Pagination';
import { getPaginatedPosts } from '@/lib/blog';
import { AnimatedSection } from '../components/AnimatedSection';
import { Metadata } from 'next';
import { absoluteUrl, personId, site } from '@/lib/site';

const POSTS_PER_PAGE = 5;

type Props = {
  searchParams: Promise<{ page?: string }>;
};

function currentPageFrom(page?: string) {
  const parsed = Number.parseInt(page ?? '1', 10);
  return Number.isFinite(parsed) && parsed > 0 ? parsed : 1;
}

export async function generateMetadata({ searchParams }: Props): Promise<Metadata> {
  const { page } = await searchParams;
  const currentPage = currentPageFrom(page);
  const title = currentPage > 1 ? `Blog — Page ${currentPage}` : 'Blog';
  const description =
    'Notes on distributed systems, web performance, developer tooling, self-hosting, and building products.';

  return {
    title,
    description,
    alternates: { canonical: `/blog${currentPage > 1 ? `?page=${currentPage}` : ''}` },
    openGraph: {
      title: `${title} | ${site.shortName}`,
      description,
      url: absoluteUrl(`/blog${currentPage > 1 ? `?page=${currentPage}` : ''}`),
      type: 'website',
      images: [site.ogImage],
    },
    twitter: {
      card: 'summary_large_image',
      title: `${title} | ${site.shortName}`,
      description,
      images: [site.ogImage],
    },
  };
}

export default async function BlogPage({ searchParams }: Props) {
  const { page } = await searchParams;
  const currentPage = currentPageFrom(page);

  const { posts, totalPages } = await getPaginatedPosts(currentPage, POSTS_PER_PAGE);

  const description =
    'Notes on distributed systems, web performance, developer tooling, self-hosting, and building products that last.';

  const blogJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Blog',
    '@id': absoluteUrl('/blog#blog'),
    name: `${site.shortName} — Blog`,
    description,
    url: absoluteUrl('/blog'),
    inLanguage: 'en-US',
    author: { '@id': personId },
    publisher: { '@id': personId },
    blogPost: posts.map((post) => ({
      '@type': 'BlogPosting',
      headline: post.title,
      description: post.excerpt,
      datePublished: post.date,
      url: absoluteUrl(`/blog/${post.id}`),
      author: { '@id': personId },
    })),
  };

  return (
    <main className="py-20">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(blogJsonLd) }}
      />
      <div className="mx-auto max-w-4xl px-6">
        <AnimatedSection>
          <Link
            href="/"
            className="mb-12 inline-flex items-center text-sm text-muted-foreground transition-colors hover:text-foreground group"
          >
            <ArrowLeft className="mr-2 h-4 w-4 transition-transform group-hover:-translate-x-1" />
            Back to home
          </Link>

          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <h1 className="mb-6 text-5xl font-medium tracking-tight text-gradient md:text-6xl">
                Blog
              </h1>
              <p className="max-w-2xl text-xl leading-relaxed text-muted-foreground">
                {description}
              </p>
            </div>
            <a
              href="/feed.xml"
              className="inline-flex items-center gap-2 rounded-full border border-border/60 px-3 py-1.5 text-xs font-medium text-muted-foreground transition-colors hover:text-foreground"
            >
              <Rss className="h-3.5 w-3.5" />
              RSS
            </a>
          </div>
        </AnimatedSection>

        <div className="mt-20 space-y-16">
          {posts.length > 0 ? (
            posts.map((post, index) => (
              <AnimatedSection key={post.id} delay={index * 0.1}>
                <Link href={`/blog/${post.id}`} className="group block">
                  <article className="space-y-4">
                    <div className="flex items-center gap-6 text-sm text-muted-foreground">
                      <div className="flex items-center gap-2">
                        <Calendar className="h-4 w-4" />
                        <time dateTime={post.date}>
                          {new Date(post.date).toLocaleDateString('en-US', {
                            year: 'numeric',
                            month: 'long',
                            day: 'numeric',
                          })}
                        </time>
                      </div>
                      <div className="flex items-center gap-2">
                        <Clock className="h-4 w-4" />
                        {post.readTime}
                      </div>
                    </div>

                    <h2 className="text-3xl font-medium tracking-tight transition-colors group-hover:text-primary">
                      {post.title}
                    </h2>

                    <p className="max-w-3xl text-lg leading-relaxed text-muted-foreground">
                      {post.excerpt}
                    </p>

                    <div className="flex items-center justify-between pt-2">
                      <div className="flex flex-wrap gap-2">
                        {post.tags.map((tag) => (
                          <span
                            key={tag}
                            className="rounded-full border border-border/50 bg-muted px-2 py-1 text-[10px] uppercase tracking-widest text-muted-foreground"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                      <div className="flex items-center text-sm font-medium text-primary opacity-0 transition-opacity group-hover:opacity-100">
                        Read more <ArrowRight className="ml-2 h-4 w-4" />
                      </div>
                    </div>
                  </article>
                </Link>
              </AnimatedSection>
            ))
          ) : (
            <p className="text-muted-foreground">No posts found on this page.</p>
          )}
        </div>

        <AnimatedSection delay={0.4}>
          <div className="mt-20 border-t border-border/40 pt-10">
            <Pagination currentPage={currentPage} totalPages={totalPages} baseUrl="/blog" />
          </div>
        </AnimatedSection>
      </div>
    </main>
  );
}
