import { getPostById, getAllPosts, readTimeToIso } from '@/lib/blog';
import { notFound } from 'next/navigation';
import { MDXRemote } from 'next-mdx-remote/rsc';
import Link from 'next/link';
import { ArrowLeft, Calendar, Clock, ChevronLeft, ChevronRight } from 'lucide-react';
import { Metadata } from 'next';
import rehypeRaw from 'rehype-raw';
import remarkGfm from 'remark-gfm';
import { absoluteUrl, personId, site } from '@/lib/site';

type Props = {
  params: Promise<{ id: string }>;
};

function truncate(text: string, max = 160) {
  if (text.length <= max) return text;
  return `${text.slice(0, max).replace(/\s+\S*$/, '')}…`;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const post = await getPostById(id);

  if (!post) {
    return { title: 'Post Not Found', robots: { index: false, follow: false } };
  }

  const url = `/blog/${id}`;
  const description = truncate(post.excerpt);

  return {
    title: post.title,
    description,
    keywords: post.tags,
    alternates: { canonical: url },
    openGraph: {
      title: post.title,
      description,
      type: 'article',
      publishedTime: post.date,
      modifiedTime: post.date,
      authors: [site.name],
      tags: post.tags,
      url: absoluteUrl(url),
      siteName: `${site.shortName} — Portfolio`,
      images: [
        {
          url: site.ogImage,
          width: site.ogImageWidth,
          height: site.ogImageHeight,
          alt: post.title,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: post.title,
      description,
      creator: '@markom',
      images: [site.ogImage],
    },
  };
}

export async function generateStaticParams() {
  const posts = await getAllPosts();
  return posts.map((post) => ({ id: post.id }));
}

export default async function SingleBlogPage({ params }: Props) {
  const { id } = await params;
  const post = await getPostById(id);

  if (!post) {
    notFound();
  }

  const url = absoluteUrl(`/blog/${id}`);
  const allPosts = await getAllPosts();
  const currentIndex = allPosts.findIndex((p) => p.id === id);
  const prevPost = currentIndex > 0 ? allPosts[currentIndex - 1] : null;
  const nextPost = currentIndex < allPosts.length - 1 ? allPosts[currentIndex + 1] : null;

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BlogPosting',
        '@id': `${url}#article`,
        headline: truncate(post.title, 110),
        description: post.excerpt,
        image: [
          {
            '@type': 'ImageObject',
            url: absoluteUrl(site.ogImage),
            width: site.ogImageWidth,
            height: site.ogImageHeight,
          },
        ],
        datePublished: post.date,
        dateModified: post.date,
        author: { '@id': personId },
        publisher: {
          '@type': 'Organization',
          name: `${site.shortName} — Portfolio`,
          url: site.url,
          logo: {
            '@type': 'ImageObject',
            url: absoluteUrl(site.ogImage),
            width: site.ogImageWidth,
            height: site.ogImageHeight,
          },
        },
        mainEntityOfPage: { '@type': 'WebPage', '@id': url },
        url,
        keywords: post.tags.join(', '),
        articleSection: post.tags[0],
        inLanguage: 'en-US',
        isPartOf: { '@type': 'Blog', '@id': absoluteUrl('/blog#blog') },
        timeRequired: readTimeToIso(post.readTime),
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
            name: 'Blog',
            item: absoluteUrl('/blog'),
          },
          {
            '@type': 'ListItem',
            position: 3,
            name: post.title,
            item: url,
          },
        ],
      },
    ],
  };

  return (
    <div className="mx-auto max-w-3xl px-6 py-20">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Link
        href="/blog"
        className="mb-12 inline-flex items-center text-sm text-muted-foreground transition-colors hover:text-foreground"
      >
        <ArrowLeft className="mr-2 h-4 w-4" />
        Back to blog
      </Link>

      <article className="prose prose-neutral dark:prose-invert max-w-none">
        <header className="not-prose mb-12">
          <div className="mb-4 flex items-center gap-4 text-sm text-muted-foreground">
            <div className="flex items-center gap-1">
              <Calendar className="h-4 w-4" />
              <time dateTime={post.date}>
                {new Date(post.date).toLocaleDateString('en-US', {
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric',
                })}
              </time>
            </div>
            <div className="flex items-center gap-1">
              <Clock className="h-4 w-4" />
              {post.readTime}
            </div>
          </div>
          <h1 className="mb-6 text-4xl font-medium leading-tight md:text-5xl">{post.title}</h1>
          <div className="flex flex-wrap items-center gap-2">
            {post.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-md bg-muted px-2 py-1 text-xs text-muted-foreground"
              >
                {tag}
              </span>
            ))}
          </div>
        </header>

        <MDXRemote
          source={post.content}
          options={{
            mdxOptions: {
              remarkPlugins: [remarkGfm],
              rehypePlugins: [rehypeRaw],
            },
          }}
        />
      </article>

      {(prevPost || nextPost) && (
        <nav className="mt-16 border-t border-border pt-8" aria-label="Blog navigation">
          <div className="grid grid-cols-2 gap-4">
            {prevPost && (
              <Link
                href={`/blog/${prevPost.id}`}
                className="group flex flex-col items-start text-left"
              >
                <div className="mb-2 flex items-center gap-2 text-sm text-muted-foreground">
                  <ChevronLeft className="h-4 w-4" />
                  Previous
                </div>
                <h3 className="font-medium transition-colors group-hover:text-primary">
                  {prevPost.title}
                </h3>
              </Link>
            )}
            {nextPost && (
              <Link
                href={`/blog/${nextPost.id}`}
                className="group flex flex-col items-end text-right"
              >
                <div className="mb-2 flex items-center gap-2 text-sm text-muted-foreground">
                  Next
                  <ChevronRight className="h-4 w-4" />
                </div>
                <h3 className="font-medium transition-colors group-hover:text-primary">
                  {nextPost.title}
                </h3>
              </Link>
            )}
          </div>
        </nav>
      )}

      <footer className="mt-20 border-t border-border pt-8">
        <div className="flex items-center justify-between">
          <p className="text-sm text-muted-foreground">Thanks for reading!</p>
          <Link href="/blog" className="text-sm font-medium underline-offset-4 hover:underline">
            Read more posts
          </Link>
        </div>
      </footer>
    </div>
  );
}
