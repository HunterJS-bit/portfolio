import { promises as fs, existsSync } from 'fs';
import path from 'path';
import matter from 'gray-matter';

const BLOG_DIR = path.join(process.cwd(), 'content/blog');

export type BlogPost = {
  id: string;
  title: string;
  date: string;
  excerpt: string;
  readTime: string;
  tags: string[];
  content: string;
};

/** Remove a leading `# Heading` from MDX so the page does not render two <h1>s. */
function stripLeadingHeading(content: string): string {
  return content.replace(/^\s*#\s+[^\n]+\n+/, '');
}

function estimateReadTime(content: string): string {
  const words = content.trim().split(/\s+/).filter(Boolean).length;
  return `${Math.max(1, Math.ceil(words / 200))} min read`;
}

function toPost(id: string, data: Record<string, unknown>, content: string): BlogPost {
  const body = stripLeadingHeading(content);
  return {
    id,
    title: String(data.title ?? id),
    date: String(data.date ?? ''),
    excerpt: String(data.excerpt ?? ''),
    readTime: String(data.readTime ?? estimateReadTime(body)),
    tags: Array.isArray(data.tags) ? data.tags.map(String) : [],
    content: body,
  };
}

/** Convert a human "3 min read" string into an ISO 8601 duration (for schema.org). */
export function readTimeToIso(readTime: string): string {
  const minutes = Number.parseInt(readTime, 10);
  return `PT${Number.isFinite(minutes) && minutes > 0 ? minutes : 1}M`;
}

export async function getAllPosts(): Promise<BlogPost[]> {
  if (!existsSync(BLOG_DIR)) {
    return [];
  }

  const files = await fs.readdir(BLOG_DIR);
  const mdxFiles = files.filter((file) => file.endsWith('.mdx'));

  const posts = await Promise.all(
    mdxFiles.map(async (file) => {
      const id = file.replace(/\.mdx$/, '');
      const fullPath = path.join(BLOG_DIR, file);
      const fileContents = await fs.readFile(fullPath, 'utf8');
      const { data, content } = matter(fileContents);
      return toPost(id, data, content);
    })
  );

  return posts.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
}

export async function getPaginatedPosts(
  page: number,
  limit: number
): Promise<{ posts: BlogPost[]; totalPages: number }> {
  const allPosts = await getAllPosts();
  const totalPages = Math.max(1, Math.ceil(allPosts.length / limit));
  const safePage = Math.min(Math.max(1, page), totalPages);
  const offset = (safePage - 1) * limit;
  const posts = allPosts.slice(offset, offset + limit);

  return { posts, totalPages };
}

export async function getPostById(id: string): Promise<BlogPost | null> {
  const safeId = path.basename(id);
  const fullPath = path.join(BLOG_DIR, `${safeId}.mdx`);
  if (!existsSync(fullPath)) {
    return null;
  }

  const fileContents = await fs.readFile(fullPath, 'utf8');
  const { data, content } = matter(fileContents);

  return toPost(safeId, data, content);
}
