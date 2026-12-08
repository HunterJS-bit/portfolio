import Link from 'next/link';
import { site } from '@/lib/site';

const footerLinks = [
  { href: '/about', label: 'About' },
  { href: '/work', label: 'Work' },
  { href: '/blog', label: 'Blog' },
  { href: '/feed.xml', label: 'RSS' },
  { href: site.socials.github, label: 'GitHub', external: true },
  { href: site.socials.linkedin, label: 'LinkedIn', external: true },
];

export const Footer = () => {
  return (
    <footer className="w-full border-t border-border/50 py-6">
      <div className="mx-auto flex max-w-4xl flex-col items-center justify-between gap-3 px-6 sm:flex-row">
        <p className="text-xs text-muted-foreground">
          © {new Date().getFullYear()} {site.name}
        </p>
        <nav aria-label="Footer" className="flex flex-wrap justify-center gap-4">
          {footerLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              {...(link.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
              className="text-xs text-muted-foreground transition-colors hover:text-foreground"
            >
              {link.label}
            </Link>
          ))}
        </nav>
      </div>
    </footer>
  );
};
