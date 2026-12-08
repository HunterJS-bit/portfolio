import { getAllPosts } from '@/lib/blog';
import { projects } from '@/lib/projects';
import { site } from '@/lib/site';

export default async function sitemap() {
  const staticPages = [
    { url: site.url, changeFrequency: 'monthly' as const, priority: 1 },
    { url: `${site.url}/about`, changeFrequency: 'monthly' as const, priority: 0.8 },
    { url: `${site.url}/work`, changeFrequency: 'monthly' as const, priority: 0.9 },
    { url: `${site.url}/blog`, changeFrequency: 'weekly' as const, priority: 0.9 },
    { url: `${site.url}/contact`, changeFrequency: 'yearly' as const, priority: 0.6 },
  ];

  const posts = await getAllPosts();
  const blogPages = posts.map((post) => ({
    url: `${site.url}/blog/${post.id}`,
    lastModified: new Date(post.date),
    changeFrequency: 'monthly' as const,
    priority: 0.8,
  }));

  const workPages = projects.map((project) => ({
    url: `${site.url}/work/${project.id}`,
    changeFrequency: 'yearly' as const,
    priority: 0.7,
  }));

  return [...staticPages, ...blogPages, ...workPages];
}
